import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Globe2,
  Compass,
  Users,
  ShieldCheck,
  Leaf,
  Award,
  Landmark,
  HeartPulse,
  Sparkles,
  Download,
  MapPin,
} from 'lucide-react';
import { HERO_SLIDES, PILLARS, TEN_COMMANDMENTS, TRADE_HUBS } from '../data/tacciData';

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const ATMOS_VERT = `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const ATMOS_FRAG = `
  varying vec3 vNormal;
  uniform vec3 uColor;
  uniform float uPower;
  uniform float uIntensity;
  void main() {
    float rim = pow(max(0.0, 0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0))), uPower);
    gl_FragColor = vec4(uColor, clamp(rim * uIntensity, 0.0, 0.92));
  }
`;

const NIGHT_GLOW_VERT = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const NIGHT_GLOW_FRAG = `
  varying vec3 vNormal;
  void main() {
    float fresnel = pow(1.0 - max(0.0, dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.5);
    vec3 skyBlue = vec3(0.22, 0.62, 1.0);
    gl_FragColor = vec4(skyBlue, fresnel * 0.42);
  }
`;

interface EarthMeshProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

function PhotorealisticEarth({ scrollProgressRef, pointerRef, reducedMotion }: EarthMeshProps) {
  const globeRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const starsRef = useRef<THREE.Points>(null);
  const travelerRefs = useRef<Array<THREE.Mesh | null>>([]);
  const tempVec = useMemo(() => new THREE.Vector3(), []);
  const { camera } = useThree();

  const [dayMap, nightMap, topoMap, waterMap, cloudsMap] = useLoader(THREE.TextureLoader, [
    '/assets/earth/earth_day.jpg',
    '/assets/earth/earth_night.jpg',
    '/assets/earth/earth_topology.png',
    '/assets/earth/earth_water.png',
    '/assets/earth/earth_clouds.png',
  ]);

  useMemo(() => {
    dayMap.colorSpace = THREE.SRGBColorSpace;
    nightMap.colorSpace = THREE.SRGBColorSpace;
    cloudsMap.colorSpace = THREE.SRGBColorSpace;
    dayMap.anisotropy = 8;
    cloudsMap.anisotropy = 4;
  }, [dayMap, nightMap, cloudsMap]);

  const radius = 2.15;

  const { arcs, primaryPos, hubNodes, starPositions, mumbaiFocusRotY } = useMemo(() => {
    const mumbai = TRADE_HUBS.find((h) => h.isPrimary) ?? TRADE_HUBS[0];
    const start = latLonToVec3(mumbai.lat, mumbai.lon, radius);
    const focusRotY = -Math.atan2(start.x, start.z);

    const builtArcs = TRADE_HUBS.filter((h) => !h.isPrimary).map((hub, idx) => {
      const end = latLonToVec3(hub.lat, hub.lon, radius);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(radius + Math.min(1.05, 0.28 + dist * 0.28));
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geometry = new THREE.TubeGeometry(curve, 52, 0.0085, 6, false);
      return { hub, curve, geometry, phase: idx * 0.37 };
    });

    const nodes = TRADE_HUBS.filter((h) => !h.isPrimary).map((h) => ({
      ...h,
      pos: latLonToVec3(h.lat, h.lon, radius + 0.018),
    }));

    const starCount = 1200;
    const arr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 14 + Math.random() * 24;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }

    return {
      arcs: builtArcs,
      primaryPos: start,
      hubNodes: nodes,
      starPositions: arr,
      mumbaiFocusRotY: focusRotY,
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgressRef.current; // 0 -> 1 through the 3D scroll experience
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Keyframed orbital choreography driven by scroll progress:
    // 0.00: Grand hero view — Earth slightly right & low, wide majesty
    // 0.35: Zoom in smoothly toward India & Mumbai HQ
    // 0.68: Shift Earth left so Apple frosted glass cards sit on the right
    // 1.00: Graceful pull-back into orbital twilight
    let targetCamX = 0.0;
    let targetCamY = 0.15;
    let targetCamZ = 6.2;
    let targetRotX = 0.34;
    let targetRotY = mumbaiFocusRotY - 0.55 + (reducedMotion ? 0 : t * 0.045);

    if (p < 0.35) {
      const k = p / 0.35;
      const ease = k * k * (3 - 2 * k);
      targetCamX = THREE.MathUtils.lerp(0.0, 0.35, ease);
      targetCamY = THREE.MathUtils.lerp(0.18, 0.48, ease);
      targetCamZ = THREE.MathUtils.lerp(6.15, 4.35, ease);
      targetRotX = THREE.MathUtils.lerp(0.32, 0.34, ease);
      targetRotY = THREE.MathUtils.lerp(
        mumbaiFocusRotY - 0.55 + (reducedMotion ? 0 : t * 0.04),
        mumbaiFocusRotY + 0.06,
        ease
      );
    } else if (p < 0.7) {
      const k = (p - 0.35) / 0.35;
      const ease = k * k * (3 - 2 * k);
      targetCamX = THREE.MathUtils.lerp(0.35, 1.45, ease);
      targetCamY = THREE.MathUtils.lerp(0.48, 0.22, ease);
      targetCamZ = THREE.MathUtils.lerp(4.35, 5.45, ease);
      targetRotX = THREE.MathUtils.lerp(0.34, 0.28, ease);
      targetRotY = THREE.MathUtils.lerp(
        mumbaiFocusRotY + 0.06,
        mumbaiFocusRotY + 0.42 + (reducedMotion ? 0 : t * 0.02),
        ease
      );
    } else {
      const k = (p - 0.7) / 0.3;
      const ease = k * k * (3 - 2 * k);
      targetCamX = THREE.MathUtils.lerp(1.45, 0.0, ease);
      targetCamY = THREE.MathUtils.lerp(0.22, -0.35, ease);
      targetCamZ = THREE.MathUtils.lerp(5.45, 7.6, ease);
      targetRotX = THREE.MathUtils.lerp(0.28, 0.16, ease);
      targetRotY = mumbaiFocusRotY + 0.42 + (reducedMotion ? 0 : t * 0.04);
    }

    // Subtle pointer parallax
    if (!reducedMotion) {
      targetCamX += px * 0.28;
      targetCamY += py * 0.18;
    }

    const lerpRate = Math.min(1, delta * 3.8);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, lerpRate);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, lerpRate);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, lerpRate);
    camera.lookAt(0, 0, 0);

    if (globeRef.current) {
      globeRef.current.rotation.x = THREE.MathUtils.lerp(globeRef.current.rotation.x, targetRotX, lerpRate);
      globeRef.current.rotation.y = THREE.MathUtils.lerp(globeRef.current.rotation.y, targetRotY, lerpRate);
    }

    if (cloudsRef.current && !reducedMotion) {
      cloudsRef.current.rotation.y += delta * 0.012;
    }

    if (starsRef.current && !reducedMotion) {
      starsRef.current.rotation.y = t * 0.004;
    }

    // Animate golden trade packets along Bezier corridors
    arcs.forEach((arc, idx) => {
      const mesh = travelerRefs.current[idx];
      if (!mesh) return;
      const prog = reducedMotion ? 0.45 : (t * 0.24 + arc.phase) % 1;
      arc.curve.getPointAt(prog, tempVec);
      mesh.position.copy(tempVec);
    });
  });

  return (
    <group>
      {/* Crisp Deep-Space Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#E2E8F0" size={0.055} transparent opacity={0.78} sizeAttenuation depthWrite={false} />
      </points>

      {/* Main Photorealistic Earth Group */}
      <group ref={globeRef}>
        {/* Real NASA Blue Marble Sphere */}
        <mesh>
          <sphereGeometry args={[radius, 96, 96]} />
          <meshPhongMaterial
            map={dayMap}
            bumpMap={topoMap}
            bumpScale={0.045}
            specularMap={waterMap}
            specular={new THREE.Color('#2B5B84')}
            shininess={18}
            emissiveMap={nightMap}
            emissive={new THREE.Color('#F5C451')}
            emissiveIntensity={0.42}
          />
        </mesh>

        {/* Inner Fresnel atmospheric scatter */}
        <mesh scale={1.006}>
          <sphereGeometry args={[radius, 64, 64]} />
          <shaderMaterial
            vertexShader={NIGHT_GLOW_VERT}
            fragmentShader={NIGHT_GLOW_FRAG}
            blending={THREE.AdditiveBlending}
            transparent
            depthWrite={false}
          />
        </mesh>

        {/* Swirling semi-transparent cloud deck */}
        <mesh ref={cloudsRef} scale={1.018}>
          <sphereGeometry args={[radius, 64, 64]} />
          <meshPhongMaterial
            map={cloudsMap}
            transparent
            opacity={0.34}
            depthWrite={false}
          />
        </mesh>

        {/* Mumbai HQ Primary Solar Beacon */}
        <mesh position={primaryPos}>
          <sphereGeometry args={[0.048, 20, 20]} />
          <meshBasicMaterial color="#FFE58F" />
        </mesh>
        <mesh position={primaryPos}>
          <sphereGeometry args={[0.095, 20, 20]} />
          <meshBasicMaterial color="#F5C451" transparent opacity={0.34} />
        </mesh>

        {/* Partner Nations Nodes */}
        {hubNodes.map((hub) => (
          <mesh key={hub.name} position={hub.pos}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshBasicMaterial color="#38BDF8" />
          </mesh>
        ))}

        {/* Luminous Bezier Trade Corridors */}
        {arcs.map((arc, i) => (
          <group key={arc.hub.name}>
            <mesh geometry={arc.geometry}>
              <meshBasicMaterial color={i % 2 === 0 ? '#F5C451' : '#38BDF8'} transparent opacity={0.48} />
            </mesh>
            <mesh
              ref={(el) => {
                travelerRefs.current[i] = el;
              }}
            >
              <sphereGeometry args={[0.024, 10, 10]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          </group>
        ))}

        {/* Subtle Orbital Meridian Ring */}
        <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
          <torusGeometry args={[2.86, 0.004, 8, 128]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Outer Volumetric Blue Rayleigh Atmosphere */}
      <mesh scale={1.18}>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial
          vertexShader={ATMOS_VERT}
          fragmentShader={ATMOS_FRAG}
          uniforms={{
            uColor: { value: new THREE.Color('#38BDF8') },
            uPower: { value: 3.1 },
            uIntensity: { value: 0.92 },
          }}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

class EarthErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function EarthFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#000000]">
      <div className="h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#38BDF8_0%,#1E3A8A_35%,#030712_78%)] shadow-[0_0_120px_rgba(56,189,248,0.45)] md:h-[520px] md:w-[520px]" />
    </div>
  );
}

const commandmentIcons = [
  Globe2,
  Compass,
  ShieldCheck,
  Leaf,
  Sparkles,
  Award,
  Users,
  Landmark,
  Landmark,
  HeartPulse,
];

interface EarthScrollExperienceProps {
  onOpenInquiry: (tab: 'membership' | 'trade') => void;
  onOpenVideo: () => void;
  onOpenBrochure: () => void;
}

export const EarthScrollExperience: React.FC<EarthScrollExperienceProps> = ({
  onOpenInquiry,
  onOpenVideo,
  onOpenBrochure,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activeSlide, setActiveSlide] = useState(0);
  const [hudProgress, setHudProgress] = useState(0);
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Track smooth normalized scroll progress inside the 3D journey
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = containerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        scrollProgressRef.current = progress;
        setHudProgress(progress);
      }
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Auto-advance hero slider
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[activeSlide];
  const stageLabel =
    hudProgress < 0.25
      ? 'ORBITAL VIEW · EARTH'
      : hudProgress < 0.58
      ? 'MUMBAI HQ · 19.07° N 72.87° E'
      : 'TRANS-ASIAN CORRIDORS · 70+ NATIONS';

  return (
    <div id="top" ref={containerRef} className="relative bg-[#000000] text-[#F5F5F7]">
      {/* PINNED FULL-VIEWPORT 3D EARTH CANVAS */}
      <div
        className={`fixed inset-0 z-0 h-screen w-full overflow-hidden transition-opacity duration-500 ${
          hudProgress >= 0.98 ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <EarthErrorBoundary fallback={<EarthFallback />}>
          <Suspense fallback={<EarthFallback />}>
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [0, 0.18, 6.15], fov: 40 }}
              gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }}
              fallback={<EarthFallback />}
            >
              <ambientLight intensity={0.42} color="#CBD5E1" />
              <directionalLight position={[-8, 5, 7]} intensity={2.4} color="#FFF4DC" />
              <directionalLight position={[6, -3, -6]} intensity={0.55} color="#38BDF8" />
              <PhotorealisticEarth
                scrollProgressRef={scrollProgressRef}
                pointerRef={pointerRef}
                reducedMotion={reducedMotion}
              />
            </Canvas>
          </Suspense>
        </EarthErrorBoundary>

        {/* Subtle cinema vignette for effortless text contrast */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_32%,rgba(0,0,0,0.72)_100%)]"
          aria-hidden="true"
        />
      </div>

      {/* Minimal Floating Telemetry Indicator (Bottom Center, above frosted cards) */}
      <div
        className={`pointer-events-none fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 transition-opacity duration-500 md:flex ${
          hudProgress >= 0.96 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="apple-glass-pill flex items-center gap-3 rounded-full px-4 py-2 text-[11px] font-medium text-[#E5E7EB] shadow-2xl">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
          <span className="font-telemetry tracking-wider">{stageLabel}</span>
          <span className="h-3 w-[1px] bg-white/20" />
          <span className="font-telemetry text-[#F5C451]">{Math.round(hudProgress * 100)}%</span>
        </div>
      </div>

      {/* SCROLLING EDITORIAL CHAPTERS LAYERED OVER THE 3D EARTH */}
      <div className="relative z-20">
        {/* CHAPTER 1: Apple-Grade Hero Slider */}
        <section className="flex min-h-screen flex-col items-center justify-center px-5 pb-16 pt-24 text-center md:px-10">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                transition={{ type: 'spring', bounce: 0, duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <div className="apple-glass-pill mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[#F5C451]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{slide.eyebrow}</span>
                </div>

                <h1 className="text-[clamp(2.65rem,6.2vw,5.4rem)] font-semibold leading-[1.03] tracking-[-0.038em] text-white drop-shadow-[0_4px_32px_rgba(0,0,0,0.65)]">
                  {slide.title}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E2E8F0] drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)] md:text-xl">
                  {slide.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('membership')}
                    className="apple-press inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-black hover:bg-[#F5C451]"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenVideo}
                    className="apple-glass-pill apple-press inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full px-6 text-sm font-medium text-white hover:bg-white/15"
                  >
                    <Play className="h-4 w-4 fill-current text-[#F5C451]" />
                    Watch Chamber Film
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Hero Slider Controls */}
            <div className="mt-12 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveSlide((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                aria-label="Previous slide"
                className="apple-glass-pill apple-press flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === activeSlide ? 'w-8 bg-[#F5C451]' : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveSlide((p) => (p + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="apple-glass-pill apple-press flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center gap-2 text-xs text-white/65">
            <span>Scroll to fly into Mumbai HQ</span>
            <div className="h-7 w-4 rounded-full border border-white/30 p-1">
              <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F5C451]" />
            </div>
          </div>
        </section>

        {/* CHAPTER 2: About TACCI — Fly-In over India & Mumbai HQ */}
        <section id="about" className="flex min-h-[110vh] items-center px-5 py-24 md:px-10 lg:px-16">
          <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.7 }}
              className="apple-glass-dark rounded-3xl p-7 md:p-10 lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#38BDF8]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Headquartered in Mumbai · Est. 24 Feb 1999</span>
              </div>

              <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                Empowering Vision. Bridging 70+ Nations.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#CBD5E1] md:text-[17px]">
                Founded as a non-governmental, non-profit chamber, TACCI unites entrepreneurs,
                industrialists, and diplomatic missions across Asia, Europe, Africa, and the
                Americas under one enduring philosophy.
              </p>

              <div className="mt-6 rounded-2xl border border-white/12 bg-white/5 p-5">
                <div className="text-lg font-medium text-[#F5C451]">
                  Vasudhaiva Kutumbakaam · वसुधैव कुटुंबकम्
                </div>
                <p className="mt-1 text-sm text-[#CBD5E1]">
                  “All people are members of one global family.”
                </p>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/12 pt-6">
                <div>
                  <div className="font-telemetry text-3xl font-semibold text-white">26+</div>
                  <div className="mt-0.5 text-xs text-[#A1A1AA]">Years Legacy</div>
                </div>
                <div>
                  <div className="font-telemetry text-3xl font-semibold text-[#38BDF8]">70+</div>
                  <div className="mt-0.5 text-xs text-[#A1A1AA]">Countries</div>
                </div>
                <div>
                  <div className="font-telemetry text-3xl font-semibold text-[#F5C451]">1,200+</div>
                  <div className="mt-0.5 text-xs text-[#A1A1AA]">Members</div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  className="apple-press inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black hover:bg-[#F5C451]"
                >
                  <Download className="h-4 w-4" />
                  Download Brochure
                </button>
              </div>
            </motion.div>

            {/* Floating Founder & Summit Visual Stack */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.7, delay: 0.1 }}
              className="grid grid-cols-12 gap-4 lg:col-span-6"
            >
              <div className="apple-glass-dark col-span-7 overflow-hidden rounded-3xl p-2">
                <img
                  src="/assets/images/about/image.jpg"
                  alt="TACCI international delegates summit"
                  className="aspect-[4/3] w-full rounded-2xl object-cover object-top"
                />
              </div>
              <div className="apple-glass-dark col-span-5 flex flex-col justify-between overflow-hidden rounded-3xl p-2">
                <img
                  src="/assets/images/about/image1.jpg"
                  alt="Dr. Sanjay Bhide, Founder and Convenor of TACCI"
                  className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                />
                <div className="p-2.5 text-left">
                  <div className="text-xs font-semibold text-white">Dr. Sanjay Bhide</div>
                  <div className="text-[11px] text-[#A1A1AA]">Founder &amp; Convenor</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CHAPTER 3: Strategic Pillars + Ten Commandments over shifted Earth */}
        <section id="commandments" className="min-h-[120vh] px-5 py-24 md:px-10 lg:px-16">
          <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left space left open so the 3D Earth shines brilliantly on desktop */}
            <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />

            {/* Right Apple Frosted Glass Column */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="apple-glass-dark rounded-3xl p-7 md:p-9">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#F5C451]">
                  Core Architecture
                </span>
                <h2 className="mt-2 text-[clamp(1.85rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em] text-white">
                  Three Pillars of Global Trade
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {PILLARS.map((pillar) => {
                    const Icon =
                      pillar.icon === 'compass' ? Compass : pillar.icon === 'users' ? Users : Globe2;
                    return (
                      <div
                        key={pillar.id}
                        className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-[#38BDF8]/40"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-4 text-base font-semibold text-white">{pillar.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                          {pillar.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="apple-glass-dark rounded-3xl p-7 md:p-9">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                      Founding Charter
                    </span>
                    <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-white">
                      Ten Commandments (Dashaadnyaas)
                    </h2>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TEN_COMMANDMENTS.map((item, idx) => {
                    const Icon = commandmentIcons[idx] ?? Globe2;
                    return (
                      <div
                        key={item.number}
                        className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5C451]/15 text-[#F5C451]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-telemetry text-[10px] text-[#38BDF8]">
                              {item.number}
                            </span>
                            <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#B4C0CE]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
