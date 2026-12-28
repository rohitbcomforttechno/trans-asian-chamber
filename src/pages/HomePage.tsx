import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Globe2,
  HeartPulse,
  Landmark,
  Leaf,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BENEFITS,
  CERTIFICATIONS,
  FUTURE_MILESTONES,
  HERO_SLIDES,
  METRICS,
  PERSONALITIES_GALLERY,
  PILLARS,
  SERVICES,
  TEN_COMMANDMENTS,
  VIPS,
  VipEntry,
} from '../data/tacciData';
import { AnimatedCounter } from '../components/AnimatedCounter';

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

interface HomePageProps {
  onOpenInquiry: (tab: 'membership' | 'trade') => void;
  onOpenVideo: () => void;
  onOpenBrochure: () => void;
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenInquiry,
  onOpenVideo,
  onOpenBrochure,
  onSelectImage,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [vipFilter, setVipFilter] = useState<'all' | VipEntry['category']>('all');
  const heroRef = useRef<HTMLElement>(null);
  const vipTrackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(heroScroll, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(heroScroll, [0, 1], [1.02, 1.12]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveSlide((p) => (p + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const slide = HERO_SLIDES[activeSlide];
  const visibleVips = vipFilter === 'all' ? VIPS : VIPS.filter((v) => v.category === vipFilter);

  return (
    <div className="bg-[#07080a] text-[#f3f5f8]">
      {/* SCROLLTIDE PARALLAX HERO + AUTO-SCROLLING SLIDER */}
      <section
        ref={heroRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative flex min-h-[96svh] items-center overflow-hidden border-b border-white/[0.08] bg-[#07080a] pt-28"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="pointer-events-none absolute inset-0"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.id}
              src={slide.backdrop}
              alt={slide.title}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 0.38, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-center"
            />
          </AnimatePresence>
        </motion.div>

        <div className="tide-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,10,0.68)_0%,rgba(7,8,10,0.52)_45%,#07080a_100%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-10 sm:px-6">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
                      {slide.eyebrow}
                    </span>
                    <span className="rounded-full border border-[#46b7ff]/40 bg-[#46b7ff]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#8bf3e6]">
                      Est. 1999
                    </span>
                  </div>

                  <h1 className="font-display max-w-4xl text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[1.01] tracking-[-0.03em] text-[#f3f5f8]">
                    {slide.title.split(' ').slice(0, -1).join(' ')}{' '}
                    <span className="text-tide">
                      {slide.title.split(' ').slice(-1)}
                    </span>
                  </h1>

                  <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[#9aa2ad] sm:text-[17px]">
                    {slide.description}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry('membership')}
                      className="btn-press inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#f3f5f8] px-7 text-sm font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
                    >
                      {slide.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={onOpenVideo}
                      className="group btn-press inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-[#46b7ff]/35 bg-[#46b7ff]/[0.07] px-5 text-sm font-medium text-[#f3f5f8] hover:border-[#46b7ff]/60 hover:bg-[#46b7ff]/[0.12]"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#46b7ff] text-[#04121f] transition-transform group-hover:scale-105">
                        <Play className="ml-0.5 h-3 w-3 fill-current" />
                      </span>
                      Why TACCI?
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Auto-Scroll Slide Switcher Card */}
            <div className="lg:col-span-4">
              <div className="glow-ring glass rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8bf3e6]">
                    Highlight Reel
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                      }
                      aria-label="Previous slide"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#101318] text-[#f3f5f8] hover:border-[#46b7ff]/60"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSlide((p) => (p + 1) % HERO_SLIDES.length)}
                      aria-label="Next slide"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#101318] text-[#f3f5f8] hover:border-[#46b7ff]/60"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-lg border transition-all ${
                        idx === activeSlide
                          ? 'border-[#46b7ff] ring-1 ring-[#46b7ff]/40'
                          : 'border-white/10 opacity-55 hover:opacity-100'
                      }`}
                    >
                      <img src={s.backdrop} alt={s.title} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>

                <div className="mt-3 flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <div
                      key={s.id}
                      className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10"
                    >
                      {idx === activeSlide && (
                        <motion.span
                          key={`${activeSlide}-${paused}`}
                          initial={{ width: '0%' }}
                          animate={{ width: paused ? '45%' : '100%' }}
                          transition={{
                            duration: paused ? 0.2 : SLIDE_INTERVAL_MS / 1000,
                            ease: 'linear',
                          }}
                          className="bg-tide-gradient absolute inset-y-0 left-0 rounded-full"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Bar */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 md:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label}>
                <div className="font-display text-3xl font-extrabold tracking-tight text-[#f3f5f8] sm:text-4xl">
                  <AnimatedCounter value={m.value} />
                  <span className="text-tide">{m.suffix}</span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9aa2ad]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCROLLTIDE MARQUEE STRIP */}
      <div className="marquee-mask overflow-hidden border-b border-white/[0.08] bg-[#0b0d10] py-4">
        <div className="animate-marquee flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9aa2ad]">
          {[...Array(2)].flatMap((_, dup) =>
            [
              '70+ Partner Nations',
              'Business Through Friendship',
              'Vasudhaiva Kutumbakaam',
              'CFBP Life Member L-A-044',
              'GATIS Global Alliance',
              'IEEE Bombay Section',
              '27th Anniversary',
              'Mumbai Headquarters',
            ].map((item) => (
              <span key={`${dup}-${item}`} className="flex shrink-0 items-center gap-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#46b7ff]" />
                {item}
              </span>
            ))
          )}
        </div>
      </div>

      {/* CORE PILLARS + ABOUT */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
              The Chamber
            </span>
            <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f3f5f8]">
              Empowering vision across <span className="text-tide">global borders.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#9aa2ad]">
              Founded on 24 February 1999 in Mumbai, TACCI is a non-governmental, non-profit
              international chamber uniting entrepreneurs, industrialists, and diplomatic missions
              under <em className="text-[#f3f5f8]">Vasudhaiva Kutumbakaam</em> — all people are
              members of one global family.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon =
                  pillar.icon === 'compass' ? Compass : pillar.icon === 'users' ? Users : Globe2;
                return (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#101318] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#46b7ff]/40"
                  >
                    <Icon className="h-5 w-5 text-[#46b7ff]" />
                    <h3 className="mt-3 text-sm font-semibold text-[#f3f5f8]">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9aa2ad]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="btn-press inline-flex h-11 items-center gap-2 rounded-full bg-[#f3f5f8] px-6 text-sm font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
              >
                Read Full Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={onOpenBrochure}
                className="btn-press inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-[#101318] px-6 text-sm font-medium text-[#f3f5f8] hover:border-[#46b7ff]/50"
              >
                27th Anniversary Brochure
              </button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="animate-float col-span-7 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0d10]">
              <img
                src="/assets/images/about/image.jpg"
                alt="TACCI Delegates Summit"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
            <div className="col-span-5 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0d10]">
              <img
                src="/assets/images/about/image1.jpg"
                alt="Dr. Sanjay Bhide, Founder and Convenor"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SCROLLTIDE TEMPLATE-STYLE SERVICES LIBRARY */}
      <section className="border-t border-white/[0.08] bg-[#07080a] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
                The Library · Services
              </span>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f3f5f8]">
                Trade &amp; advisory <span className="text-tide">solutions.</span>
              </h2>
            </div>
            <Link
              to="/business-opportunity"
              className="btn-press inline-flex h-10 items-center gap-1.5 rounded-full border border-[#46b7ff]/35 bg-[#46b7ff]/[0.07] px-5 text-xs font-semibold text-[#8bf3e6] hover:border-[#46b7ff]/60"
            >
              Explore Opportunities
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.id} className="group flex flex-col">
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0d10] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-white/[0.16]">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[16px] font-semibold tracking-tight text-[#f3f5f8]">
                      {s.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5b636e]">{s.subtitle}</p>
                  </div>
                  <span className="rounded-full border border-[#46b7ff]/40 bg-[#46b7ff]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#8bf3e6]">
                    {s.index}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#9aa2ad]">{s.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {s.highlights.map((h) => (
                    <li
                      key={h}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#101318] px-3 py-1 text-[11px] text-[#9aa2ad]"
                    >
                      <Check className="h-3 w-3 text-[#8bf3e6]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIP DIGNITARIES SLIDER */}
      <section className="border-t border-white/[0.08] bg-[#0b0d10] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
                Diplomatic Circle
              </span>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f3f5f8]">
                Meet our <span className="text-tide">VIPs.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'diplomatic', 'civic', 'culture'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setVipFilter(cat);
                    vipTrackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                  }}
                  className={`btn-press h-9 cursor-pointer rounded-full px-4 text-xs font-semibold capitalize ${
                    vipFilter === cat
                      ? 'bg-[#f3f5f8] text-[#07080a]'
                      : 'border border-white/12 bg-[#101318] text-[#9aa2ad] hover:text-[#f3f5f8]'
                  }`}
                >
                  {cat === 'all' ? 'All (17)' : cat}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={vipTrackRef}
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          >
            {visibleVips.map((vip) => (
              <button
                key={vip.id}
                type="button"
                onClick={() =>
                  onSelectImage({ src: vip.image, title: vip.name, caption: vip.caption })
                }
                className="group flex w-[290px] shrink-0 snap-start cursor-pointer flex-col text-left sm:w-[340px]"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#46b7ff]/45">
                  <img
                    src={vip.image}
                    alt={vip.caption}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-3.5 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[15px] font-semibold tracking-tight text-[#f3f5f8]">
                      {vip.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#8bf3e6]">{vip.role}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <Link
              to="/my-gallery"
              className="text-xs font-medium text-[#8bf3e6] hover:underline"
            >
              View full photo archive →
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => vipTrackRef.current?.scrollBy({ left: -380, behavior: 'smooth' })}
                aria-label="Scroll VIPs left"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#101318] text-[#f3f5f8] hover:border-[#46b7ff]/60"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => vipTrackRef.current?.scrollBy({ left: 380, behavior: 'smooth' })}
                aria-label="Scroll VIPs right"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#101318] text-[#f3f5f8] hover:border-[#46b7ff]/60"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TEN COMMANDMENTS + MILESTONES */}
      <section className="border-t border-white/[0.08] bg-[#07080a] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-10">
            <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
              Founding Charter
            </span>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f3f5f8]">
              Ten Commandments <span className="text-tide">(Dashaadnyaas)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TEN_COMMANDMENTS.map((item, idx) => {
              const Icon = commandmentIcons[idx] ?? Globe2;
              return (
                <div
                  key={item.number}
                  className="flex gap-4 rounded-2xl border border-white/[0.08] bg-[#101318] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#46b7ff]/35"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#46b7ff]/30 bg-[#46b7ff]/10 text-[#8bf3e6]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#46b7ff]">
                        {item.number}
                      </span>
                      <h3 className="text-[15px] font-semibold text-[#f3f5f8]">{item.title}</h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9aa2ad]">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS, BENEFITS & FILM */}
      <section className="border-t border-white/[0.08] bg-[#0b0d10] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
                Member Benefits
              </span>
              <h2 className="font-display mt-3 text-[clamp(1.9rem,3.4vw,2.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
                Why leaders join <span className="text-tide">TACCI.</span>
              </h2>
              <ul className="mt-6 space-y-3.5">
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-[#9aa2ad]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#46b7ff]/15 text-[#8bf3e6]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/membership-benefit"
                className="btn-press mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-[#f3f5f8] px-6 text-sm font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
              >
                All Member Benefits
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={onOpenVideo}
                className="glow-ring group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl border border-white/[0.1] bg-[#07080a]"
              >
                <img
                  src="/assets/images/hero/banner.jpg"
                  alt="TACCI Chamber Film preview"
                  className="h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080a]/90 via-[#07080a]/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#46b7ff] text-[#04121f] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
                <div className="absolute bottom-5 left-6 text-left">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8bf3e6]">
                    Chamber Film
                  </span>
                  <div className="font-display text-xl font-bold text-[#f3f5f8]">
                    25+ Years of Business Through Friendship
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* 4 Certifications */}
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() =>
                  onSelectImage({
                    src: c.image,
                    title: c.title,
                    caption: `${c.issuer} · ${c.code} (${c.year})`,
                  })
                }
                className="group flex cursor-pointer flex-col text-left"
              >
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318] p-2.5 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#46b7ff]/45">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="aspect-[3/4] w-full rounded-xl object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#8bf3e6]">
                  <span>{c.code}</span>
                  <span className="text-[#5b636e]">{c.year}</span>
                </div>
                <h3 className="mt-1 text-sm font-semibold text-[#f3f5f8]">{c.title}</h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FUTURE MILESTONES + FELICITATIONS MARQUEE */}
      <section className="border-t border-white/[0.08] bg-[#07080a] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
            Roadmap
          </span>
          <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            Future <span className="text-tide">milestones.</span>
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FUTURE_MILESTONES.map((m) => (
              <div
                key={m.number}
                className="rounded-2xl border border-white/[0.08] bg-[#101318] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18]"
              >
                <span className="font-mono text-[11px] font-bold text-[#46b7ff]">{m.number}</span>
                <h3 className="mt-2 text-base font-semibold text-[#f3f5f8]">{m.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9aa2ad]">{m.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
                Celebrating Distinguished Personalities
              </span>
              <Link to="/my-gallery" className="text-xs font-medium text-[#8bf3e6] hover:underline">
                See all photos →
              </Link>
            </div>
            <div className="marquee-mask overflow-hidden">
              <div className="animate-marquee flex gap-4">
                {[...PERSONALITIES_GALLERY.slice(0, 8), ...PERSONALITIES_GALLERY.slice(0, 8)].map(
                  (p, i) => (
                    <button
                      key={`${p.id}-${i}`}
                      type="button"
                      onClick={() =>
                        onSelectImage({ src: p.image, title: p.title, caption: p.subtitle })
                      }
                      className="w-64 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318]"
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover object-top"
                      />
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
