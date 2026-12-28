import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Globe2,
  HeartPulse,
  Landmark,
  Leaf,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { HERO_SLIDES, PILLARS, TEN_COMMANDMENTS } from '../data/tacciData';

const SLIDE_INTERVAL_MS = 5500;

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

interface HeroParallaxSliderProps {
  onOpenInquiry: (tab: 'membership' | 'trade') => void;
  onOpenVideo: () => void;
  onOpenBrochure: () => void;
}

export const HeroParallaxSlider: React.FC<HeroParallaxSliderProps> = ({
  onOpenInquiry,
  onOpenVideo,
  onOpenBrochure,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  // Real scroll-linked parallax for Hero background & content
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '24%']);
  const heroBgScale = useTransform(heroScroll, [0, 1], [1.02, 1.14]);
  const heroContentY = useTransform(heroScroll, [0, 1], ['0%', '32%']);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.78], [1, 0]);

  // Real scroll-linked parallax for About photography stack
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const summitImgY = useTransform(aboutScroll, [0, 1], [36, -36]);
  const founderImgY = useTransform(aboutScroll, [0, 1], [68, -52]);

  // Auto-scrolling hero image slider (pauses smoothly on hover)
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const slide = HERO_SLIDES[activeSlide];

  return (
    <div id="top" className="bg-[#000000] text-[#F5F5F7]">
      {/* FULL-BLEED AUTO-SCROLLING HERO IMAGE SLIDER WITH PARALLAX */}
      <section
        ref={heroRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#05070A]"
      >
        {/* Parallax Background Image Layer */}
        <motion.div
          style={{ y: heroBgY, scale: heroBgScale }}
          className="pointer-events-none absolute inset-0"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.id}
              src={slide.backdrop}
              alt={slide.title}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1.0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-center"
            />
          </AnimatePresence>
        </motion.div>

        {/* Rich cinematic gradient overlay for crisp legibility */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.42)_42%,rgba(0,0,0,0.88)_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(56,189,248,0.16)_0%,transparent_50%),radial-gradient(circle_at_80%_75%,rgba(245,196,81,0.16)_0%,transparent_48%)]"
          aria-hidden="true"
        />

        {/* Hero Foreground Content with Parallax Drift */}
        <motion.div
          style={{ y: heroContentY, opacity: heroContentOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center px-5 pb-20 pt-28 text-center md:px-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.65 }}
              className="flex flex-col items-center"
            >
              <div className="apple-glass-pill mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[#F5C451]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{slide.eyebrow}</span>
              </div>

              <h1 className="max-w-4xl text-[clamp(2.65rem,6.2vw,5.4rem)] font-semibold leading-[1.03] tracking-[-0.038em] text-white drop-shadow-[0_6px_32px_rgba(0,0,0,0.65)]">
                {slide.title}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E2E8F0] drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)] md:text-xl">
                {slide.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('membership')}
                  className="apple-press inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-black shadow-xl hover:bg-[#F5C451]"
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

          {/* Auto-Scroll Progress Indicators + Slide Controls */}
          <div className="mt-14 flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous hero slide"
              className="apple-glass-pill apple-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Show slide ${idx + 1}: ${s.title}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`relative h-1.5 cursor-pointer overflow-hidden rounded-full bg-white/30 transition-all duration-300 ${
                      isActive ? 'w-14' : 'w-5 hover:bg-white/55'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        key={`${activeSlide}-${paused}`}
                        initial={{ width: '0%' }}
                        animate={{ width: paused ? '45%' : '100%' }}
                        transition={{
                          duration: paused ? 0.25 : SLIDE_INTERVAL_MS / 1000,
                          ease: 'linear',
                        }}
                        className="absolute inset-y-0 left-0 rounded-full bg-[#F5C451]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next hero slide"
              className="apple-glass-pill apple-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Bottom Floating Thumbnail Preview Strip */}
        <div className="absolute inset-x-0 bottom-6 z-20 mx-auto hidden max-w-[1280px] items-end justify-between px-10 md:flex">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`group relative h-14 w-24 cursor-pointer overflow-hidden rounded-xl border transition-all duration-300 ${
                  idx === activeSlide
                    ? 'scale-105 border-[#F5C451] shadow-[0_0_24px_rgba(245,196,81,0.35)]'
                    : 'border-white/20 opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={s.backdrop}
                  alt={s.title}
                  className="h-full w-full object-cover"
                />
                <span className="font-telemetry absolute bottom-1 left-1.5 rounded bg-black/65 px-1 text-[9px] font-medium text-white">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>

          <div className="apple-glass-pill flex items-center gap-4 rounded-full px-5 py-2 text-xs text-white/85">
            <span className="font-telemetry text-[#F5C451]">
              0{activeSlide + 1} / 0{HERO_SLIDES.length}
            </span>
            <span className="h-3 w-[1px] bg-white/20" />
            <span>{paused ? 'Paused' : 'Auto-scrolling'}</span>
          </div>
        </div>
      </section>

      {/* PARALLAX ABOUT SECTION */}
      <section
        id="about"
        ref={aboutRef}
        className="relative overflow-hidden bg-[#06090F] px-5 py-24 md:px-10 md:py-32 lg:px-16"
      >
        {/* Subtle ambient glowing orb */}
        <div
          className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#38BDF8]/12 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-[#F5C451]/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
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
              industrialists, and diplomatic missions across Asia, Europe, Africa, and the Americas
              under one enduring philosophy.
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

          {/* Parallax Dual Photography Stack */}
          <div className="grid grid-cols-12 items-start gap-4 lg:col-span-6">
            <motion.div
              style={{ y: summitImgY }}
              className="apple-glass-dark col-span-7 overflow-hidden rounded-3xl p-2"
            >
              <img
                src="/assets/images/about/image.jpg"
                alt="TACCI international delegates summit"
                className="aspect-[4/3] w-full rounded-2xl object-cover object-top"
              />
            </motion.div>
            <motion.div
              style={{ y: founderImgY }}
              className="apple-glass-dark col-span-5 flex flex-col justify-between overflow-hidden rounded-3xl p-2 lg:mt-10"
            >
              <img
                src="/assets/images/about/image1.jpg"
                alt="Dr. Sanjay Bhide, Founder and Convenor of TACCI"
                className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
              />
              <div className="p-2.5 text-left">
                <div className="text-xs font-semibold text-white">Dr. Sanjay Bhide</div>
                <div className="text-[11px] text-[#A1A1AA]">Founder &amp; Convenor</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CORE PILLARS & TEN COMMANDMENTS */}
      <section
        id="commandments"
        className="relative overflow-hidden bg-[#0A0E17] px-5 py-24 md:px-10 md:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-[1320px] space-y-12">
          {/* 3 Strategic Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.65 }}
            className="apple-glass-dark rounded-3xl p-7 md:p-10"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F5C451]">
              Core Architecture
            </span>
            <h2 className="mt-2 text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold tracking-[-0.03em] text-white">
              Three Pillars of Global Trade
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PILLARS.map((pillar, idx) => {
                const Icon =
                  pillar.icon === 'compass' ? Compass : pillar.icon === 'users' ? Users : Globe2;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ delay: idx * 0.08, type: 'spring', bounce: 0, duration: 0.5 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-[#38BDF8]/45 hover:bg-white/[0.07]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Ten Commandments Grid */}
          <div>
            <div className="mb-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                Founding Charter
              </span>
              <h2 className="mt-2 text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold tracking-[-0.03em] text-white">
                Ten Commandments (Dashaadnyaas)
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
              {TEN_COMMANDMENTS.map((item, idx) => {
                const Icon = commandmentIcons[idx] ?? Globe2;
                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{
                      delay: (idx % 2) * 0.05,
                      type: 'spring',
                      bounce: 0,
                      duration: 0.5,
                    }}
                    whileHover={{ y: -2 }}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-[#F5C451]/40 hover:bg-white/[0.07]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5C451]/15 text-[#F5C451]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-telemetry text-[11px] font-medium text-[#38BDF8]">
                          {item.number}
                        </span>
                        <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#B4C0CE]">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
