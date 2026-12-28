import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, ChevronLeft, ChevronRight, Globe2 } from 'lucide-react';
import { HERO_SLIDES, TRADE_HUBS } from '../data/tacciData';
import { TradeGlobe } from './TradeGlobe';

interface HeroSectionProps {
  onOpenInquiry: (defaultTab: 'membership' | 'trade') => void;
  onOpenVideo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenInquiry, onOpenVideo }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [hubIdx, setHubIdx] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const hubTimer = window.setInterval(() => {
      setHubIdx((prev) => (prev + 1 >= TRADE_HUBS.length ? 1 : prev + 1));
    }, 3200);
    return () => window.clearInterval(hubTimer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];
  const activeHub = TRADE_HUBS[hubIdx];

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-[#0B1414] pt-24 text-[#F4F3EE]"
    >
      {/* Subtle crossfading atmospheric reference photo behind 3D globe */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.16 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="pointer-events-none absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.backdrop})` }}
          aria-hidden="true"
        />
      </AnimatePresence>

      {/* Atmospheric vignette + grain grid */}
      <div
        className="hero-grain pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(46,106,101,0.28)_0%,rgba(11,20,20,0.88)_56%,#0B1414_100%)]"
        aria-hidden="true"
      />

      {/* Main Content Split */}
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-6rem)] max-w-[1320px] grid-cols-1 items-center gap-10 px-5 pb-14 pt-6 md:px-10 lg:grid-cols-12 lg:gap-8 lg:px-14">
        {/* Left Editorial Column */}
        <div className="flex flex-col items-start lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C9A227]" aria-hidden="true" />
                <span className="font-mono-label text-[11px] font-medium text-[#DFBA4B]">
                  {slide.eyebrow}
                </span>
              </div>

              <h1 className="font-display max-w-[15ch] text-[clamp(2.5rem,5.2vw,4.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#F4F3EE]">
                {slide.title}
              </h1>

              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#B8C4C3] md:text-lg">
                {slide.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('membership')}
                  className="inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-sm bg-[#C9A227] px-7 text-sm font-semibold text-[#0B1414] transition-colors duration-200 hover:bg-[#DFBA4B]"
                >
                  {slide.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenVideo}
                  className="inline-flex h-12 cursor-pointer items-center gap-3 rounded-sm border border-[#F4F3EE]/24 bg-[#122020]/50 px-6 text-sm font-medium text-[#F4F3EE] backdrop-blur-sm transition-colors duration-200 hover:border-[#C9A227] hover:text-[#DFBA4B]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C9A227]/20 text-[#DFBA4B]">
                    <Play className="h-3 w-3 fill-current" />
                  </span>
                  Watch Chamber Film
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Navigation + Key Metrics */}
          <div className="mt-12 flex w-full flex-wrap items-center justify-between gap-6 border-t border-[#F4F3EE]/12 pt-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous hero slide"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F4F3EE]/18 text-[#D6DCDC] transition-colors hover:border-[#C9A227] hover:text-[#DFBA4B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-label text-[11px] text-[#A6B5B4]">
                0{activeSlide + 1} / 0{HERO_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next hero slide"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F4F3EE]/18 text-[#D6DCDC] transition-colors hover:border-[#C9A227] hover:text-[#DFBA4B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-6">
              <div>
                <div className="font-display text-2xl font-semibold text-[#F4F3EE]">26+</div>
                <div className="font-mono-label text-[10px] text-[#A6B5B4]">Years</div>
              </div>
              <div className="h-8 w-[1px] bg-[#F4F3EE]/14" aria-hidden="true" />
              <div>
                <div className="font-display text-2xl font-semibold text-[#F4F3EE]">70+</div>
                <div className="font-mono-label text-[10px] text-[#A6B5B4]">Countries</div>
              </div>
              <div className="h-8 w-[1px] bg-[#F4F3EE]/14" aria-hidden="true" />
              <div>
                <div className="font-display text-2xl font-semibold text-[#F4F3EE]">1,200+</div>
                <div className="font-mono-label text-[10px] text-[#A6B5B4]">Members</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 3D Interactive Trade Globe Column */}
        <div className="relative flex h-[380px] flex-col items-center justify-center sm:h-[460px] lg:col-span-6 lg:h-[600px]">
          <TradeGlobe />

          {/* Floating Diplomatic Corridor Telemetry Badge */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 flex w-[min(92%,340px)] -translate-x-1/2 items-center justify-between rounded border border-[#C9A227]/30 bg-[#0B1414]/82 px-4 py-3 backdrop-blur-md lg:left-6 lg:translate-x-0">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A227]/15 text-[#DFBA4B]">
                <Globe2 className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono-label text-[10px] text-[#C9A227]">Active Corridor</div>
                <div className="text-sm font-medium text-[#F4F3EE]">
                  Mumbai → {activeHub.name}, {activeHub.country}
                </div>
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-[#2ECC71] shadow-[0_0_8px_#2ECC71]" />
          </div>

          <div className="pointer-events-none absolute right-4 top-4 hidden rounded border border-[#F4F3EE]/12 bg-[#0B1414]/65 px-3 py-1.5 backdrop-blur-sm md:block">
            <span className="font-mono-label text-[10px] text-[#A6B5B4]">
              Drag to rotate · 19.07° N 72.87° E
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
