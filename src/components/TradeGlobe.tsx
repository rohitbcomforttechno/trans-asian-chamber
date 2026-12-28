import React, { Component, Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { TRADE_HUBS } from '../data/tacciData';

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const ATMOSPHERE_VERTEX = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT = `
  varying vec3 vNormal;
  uniform vec3 uColor;
  uniform float uIntensity;
  void main() {
    float glow = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    gl_FragColor = vec4(uColor, clamp(glow * uIntensity, 0.0, 0.85));
  }
`;

const GLOBE_SURFACE_VERTEX = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GLOBE_SURFACE_FRAGMENT = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    // Subtle lat/lon architectural grid
    vec2 grid = abs(fract(vUv * vec2(24.0, 12.0) - 0.5) - 0.5) / fwidth(vUv * vec2(24.0, 12.0));
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    // Subtle procedural dot matrix representing global network nodes
    vec2 cell = floor(vUv * vec2(72.0, 36.0));
    vec2 cellUv = fract(vUv * vec2(72.0, 36.0)) - 0.5;
    float seed = hash(cell);
    float dotMask = smoothstep(0.22, 0.06, length(cellUv)) * step(0.56, seed);

    // Rim lighting
    float rim = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.2);

    // Base deep obsidian-teal ocean surface
    vec3 baseColor = vec3(0.055, 0.115, 0.118);
    vec3 tealGlow = vec3(0.14, 0.28, 0.27);
    vec3 goldAccent = vec3(0.79, 0.635, 0.153);

    vec3 color = mix(baseColor, tealGlow, rim * 0.65);
    color += vec3(0.18, 0.30, 0.29) * line * 0.28;
    color += mix(vec3(0.25, 0.45, 0.43), goldAccent, step(0.92, seed)) * dotMask * (0.35 + 0.18 * sin(uTime * 1.4 + seed * 12.0));

    gl_FragColor = vec4(color, 1.0);
  }
`;

interface GlobeCoreProps {
  reducedMotion: boolean;
}

function GlobeCore({ reducedMotion }: GlobeCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const surfaceMatRef = useRef<THREE.ShaderMaterial>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const radius = 2.05;

  const { arcs, hubPositions, primaryPos, starPositions } = useMemo(() => {
    const primary = TRADE_HUBS.find((h) => h.isPrimary) ?? TRADE_HUBS[0];
    const start = latLonToVec3(primary.lat, primary.lon, radius);

    const builtArcs = TRADE_HUBS.filter((h) => !h.isPrimary).map((hub, i) => {
      const end = latLonToVec3(hub.lat, hub.lon, radius);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const distance = start.distanceTo(end);
      mid.normalize().multiplyScalar(radius + Math.min(0.95, 0.28 + distance * 0.26));
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geometry = new THREE.TubeGeometry(curve, 44, 0.0085, 6, false);
      const markerGeo = new THREE.SphereGeometry(0.032, 12, 12);
      return { hub, curve, geometry, markerGeo, end, phase: i * 0.45 };
    });

    const positions = TRADE_HUBS.map((h) => ({
      ...h,
      pos: latLonToVec3(h.lat, h.lon, radius + 0.015),
    }));

    const starCount = 320;
    const arr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 4.2 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }

    return { arcs: builtArcs, hubPositions: positions, primaryPos: start, starPositions: arr };
  }, []);

  const travelerRefs = useRef<Array<THREE.Mesh | null>>([]);
  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (surfaceMatRef.current) {
      surfaceMatRef.current.uniforms.uTime.value = reducedMotion ? 0 : t;
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.085;
    }

    if (ringsRef.current && !reducedMotion) {
      ringsRef.current.rotation.z = t * 0.06;
    }

    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y = -t * 0.015;
    }

    // Animate golden trade packets along Bezier corridors
    arcs.forEach((arc, i) => {
      const mesh = travelerRefs.current[i];
      if (!mesh) return;
      const progress = reducedMotion ? 0.5 : (t * 0.22 + arc.phase) % 1;
      arc.curve.getPointAt(progress, tempVec);
      mesh.position.copy(tempVec);
    });
  });

  return (
    <group>
      {/* Ambient particle constellation */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#C9A227"
          size={0.028}
          transparent
          opacity={0.42}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Main rotating globe oriented toward India / Eurasia initially */}
      <group ref={groupRef} rotation={[0.28, -2.55, 0.08]}>
        {/* Custom GLSL textured core sphere */}
        <mesh>
          <sphereGeometry args={[radius, 64, 64]} />
          <shaderMaterial
            ref={surfaceMatRef}
            vertexShader={GLOBE_SURFACE_VERTEX}
            fragmentShader={GLOBE_SURFACE_FRAGMENT}
            uniforms={{ uTime: { value: 0 } }}
          />
        </mesh>

        {/* Subtle wireframe meridian shell */}
        <mesh>
          <sphereGeometry args={[radius + 0.012, 24, 16]} />
          <meshBasicMaterial color="#C9A227" wireframe transparent opacity={0.06} />
        </mesh>

        {/* Primary Mumbai HQ beacon */}
        <mesh position={primaryPos}>
          <sphereGeometry args={[0.062, 16, 16]} />
          <meshBasicMaterial color="#DFBA4B" />
        </mesh>
        <mesh position={primaryPos}>
          <sphereGeometry args={[0.115, 16, 16]} />
          <meshBasicMaterial color="#C9A227" transparent opacity={0.28} />
        </mesh>

        {/* Partner hub nodes */}
        {hubPositions
          .filter((h) => !h.isPrimary)
          .map((hub) => (
            <mesh key={hub.name} position={hub.pos}>
              <sphereGeometry args={[0.028, 10, 10]} />
              <meshBasicMaterial color="#F4F3EE" />
            </mesh>
          ))}

        {/* Golden Bezier trade corridors + traveling beacons */}
        {arcs.map((arc, i) => (
          <group key={arc.hub.name}>
            <mesh geometry={arc.geometry}>
              <meshBasicMaterial color="#C9A227" transparent opacity={0.42} />
            </mesh>
            <mesh
              ref={(el) => {
                travelerRefs.current[i] = el;
              }}
            >
              <sphereGeometry args={[0.026, 8, 8]} />
              <meshBasicMaterial color="#FFE68C" />
            </mesh>
          </group>
        ))}

        {/* Subtle orbital ring */}
        <group ref={ringsRef} rotation={[Math.PI / 2.25, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.68, 0.006, 8, 96]} />
            <meshBasicMaterial color="#C9A227" transparent opacity={0.32} />
          </mesh>
          <mesh rotation={[0.42, 0.15, 0]}>
            <torusGeometry args={[2.92, 0.004, 8, 96]} />
            <meshBasicMaterial color="#7FA8A5" transparent opacity={0.2} />
          </mesh>
        </group>
      </group>

      {/* Outer Fresnel atmospheric halo */}
      <mesh scale={1.16}>
        <sphereGeometry args={[radius, 48, 48]} />
        <shaderMaterial
          vertexShader={ATMOSPHERE_VERTEX}
          fragmentShader={ATMOSPHERE_FRAGMENT}
          uniforms={{
            uColor: { value: new THREE.Color('#2E6A65') },
            uIntensity: { value: 0.78 },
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

class GlobeErrorBoundary extends Component<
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

function StaticGlobeFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-label="Global trade network illustration centered on Mumbai"
    >
      <div className="relative h-72 w-72 rounded-full border border-[#C9A227]/35 bg-[radial-gradient(circle_at_35%_30%,#214442_0%,#0E1D1D_65%,#081010_100%)] shadow-[0_0_90px_rgba(46,106,101,0.35)] md:h-[420px] md:w-[420px]">
        <div className="absolute inset-6 rounded-full border border-[#F4F3EE]/12" />
        <div className="absolute inset-16 rounded-full border border-dashed border-[#C9A227]/25" />
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DFBA4B] shadow-[0_0_18px_#C9A227]" />
        <span className="font-mono-label absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] text-[#A6B5B4]">
          19.07° N · 72.87° E
        </span>
      </div>
    </div>
  );
}

export const TradeGlobe: React.FC = () => {
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <GlobeErrorBoundary fallback={<StaticGlobeFallback />}>
        <Suspense fallback={<StaticGlobeFallback />}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0.4, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            fallback={<StaticGlobeFallback />}
          >
            <ambientLight intensity={0.65} />
            <directionalLight position={[6, 5, 5]} intensity={1.1} color="#F4E3B0" />
            <directionalLight position={[-6, -3, -4]} intensity={0.45} color="#4A8A84" />
            <GlobeCore reducedMotion={reducedMotion} />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate={!reducedMotion}
              autoRotateSpeed={0.35}
              minPolarAngle={Math.PI * 0.28}
              maxPolarAngle={Math.PI * 0.72}
            />
          </Canvas>
        </Suspense>
      </GlobeErrorBoundary>
    </div>
  );
};
