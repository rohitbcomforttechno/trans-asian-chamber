import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Play,
} from 'lucide-react';
import {
  BENEFITS,
  CERTIFICATIONS,
  FUTURE_MILESTONES,
  METRICS,
  PERSONALITIES_GALLERY,
} from '../data/tacciData';

interface AwardsAndFilmSectionProps {
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
  onOpenVideo: () => void;
  onOpenInquiry: (defaultTab: 'membership' | 'trade') => void;
}

export const AwardsAndFilmSection: React.FC<AwardsAndFilmSectionProps> = ({
  onSelectImage,
  onOpenVideo,
  onOpenInquiry,
}) => {
  const galleryRef = useRef<HTMLDivElement>(null);

  const slideGallery = (dir: number) => {
    if (!galleryRef.current) return;
    galleryRef.current.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Distinguished Personalities Image Slider */}
      <section className="bg-[#F5F5F7] py-20 text-[#1D1D1F] md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#9A6F08]">
                <Award className="h-3.5 w-3.5" />
                <span>Felicitations &amp; Honours</span>
              </span>
              <h2 className="mt-2.5 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                Celebrating Excellence.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => slideGallery(-1)}
                aria-label="Previous felicitation slide"
                className="apple-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#1D1D1F] shadow-sm hover:bg-[#1D1D1F] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => slideGallery(1)}
                aria-label="Next felicitation slide"
                className="apple-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#1D1D1F] shadow-sm hover:bg-[#1D1D1F] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={galleryRef}
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          >
            {PERSONALITIES_GALLERY.map((person) => (
              <button
                key={person.id}
                type="button"
                onClick={() =>
                  onSelectImage({
                    src: person.image,
                    title: person.title,
                    caption: person.subtitle,
                  })
                }
                className="group relative w-[290px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-3xl bg-black text-left shadow-sm sm:w-[340px]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={person.image}
                    alt={person.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="text-[11px] font-medium text-[#F5C451]">{person.subtitle}</div>
                  <div className="mt-0.5 text-base font-semibold text-white">{person.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Future Milestones Grid */}
      <section id="milestones" className="bg-[#FFFFFF] py-20 text-[#1D1D1F] md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0066CC]">
              Future Roadmap
            </span>
            <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
              Nine strategic milestones ahead.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FUTURE_MILESTONES.map((item, i) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ type: 'spring', bounce: 0, duration: 0.5, delay: (i % 3) * 0.04 }}
                className="rounded-3xl bg-[#F5F5F7] p-7 transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)]"
              >
                <span className="font-telemetry text-xs font-semibold text-[#0066CC]">
                  {item.number}
                </span>
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#1D1D1F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Strip — High-Contrast Cinema Black */}
      <section className="relative overflow-hidden bg-[#000000] py-20 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: 'url(/assets/images/hero/banner.jpg)' }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label} className="text-center lg:text-left">
                <div className="font-telemetry text-5xl font-semibold tracking-tight text-white md:text-6xl">
                  {m.value.toLocaleString()}
                  <span className="text-[#F5C451]">{m.suffix}</span>
                </div>
                <div className="mt-2 text-sm font-medium text-[#A1A1AA]">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section id="certifications" className="bg-[#F5F5F7] py-20 text-[#1D1D1F] md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#9A6F08]">
                Recognition &amp; Credentials
              </span>
              <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                Backed by trusted institutions.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#6E6E73] md:text-base">
              Over 300 consulting projects delivered with formal accreditation from CFBP, GATIS,
              IEEE Bombay Section, and national initiatives.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() =>
                  onSelectImage({
                    src: cert.image,
                    title: cert.title,
                    caption: `${cert.issuer} · ${cert.code} (${cert.year})`,
                  })
                }
                className="apple-card-light group flex cursor-pointer flex-col overflow-hidden rounded-3xl text-left transition-all duration-300"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#ECECEE] p-3">
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className="h-full w-full rounded-2xl object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#9A6F08]">
                    <span className="font-telemetry">{cert.code}</span>
                    <span className="font-telemetry text-[#6E6E73]">{cert.year}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-[#1D1D1F]">{cert.title}</h3>
                  <p className="mt-1 text-xs text-[#6E6E73]">{cert.issuer}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Chamber Film & Benefits Showcase */}
      <section className="bg-[#FFFFFF] py-20 text-[#1D1D1F] md:py-28">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0066CC]">
              Chamber Film &amp; Benefits
            </span>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
              Why leaders choose TACCI.
            </h2>

            <ul className="mt-8 space-y-4">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1D1D1F] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-[15px] leading-relaxed text-[#3A3A3C]">{b}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onOpenInquiry('membership')}
              className="apple-press mt-9 inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#1D1D1F] px-7 text-sm font-semibold text-white hover:bg-[#0066CC]"
            >
              Join Our Network
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={onOpenVideo}
              aria-label="Play TACCI Official Film"
              className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-[32px] bg-black shadow-[0_24px_64px_rgba(0,0,0,0.18)]"
            >
              <img
                src="/assets/images/hero/banner.jpg"
                alt="TACCI Official Film preview"
                className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="apple-press flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-black shadow-2xl backdrop-blur-md group-hover:bg-[#F5C451]">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </div>
              <div className="absolute bottom-6 left-7 text-left">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#F5C451]">
                  Watch the Film
                </div>
                <div className="mt-0.5 text-xl font-semibold text-white">
                  Business Through Friendship
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
