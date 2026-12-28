import React from 'react';
import { motion } from 'framer-motion';
import { Check, Play, ArrowRight, Expand } from 'lucide-react';
import { BENEFITS, CERTIFICATIONS } from '../data/tacciData';

interface CertificationsAndBenefitsProps {
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
  onOpenVideo: () => void;
  onOpenInquiry: (defaultTab: 'membership' | 'trade') => void;
}

export const CertificationsAndBenefits: React.FC<CertificationsAndBenefitsProps> = ({
  onSelectImage,
  onOpenVideo,
  onOpenInquiry,
}) => {
  return (
    <div className="bg-[#F8F7F3] text-[#0F1919]">
      {/* Success Stories & Certifications */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
          <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#8A6B0E]" aria-hidden="true" />
                <span className="font-mono-label text-[11px] font-medium text-[#6F5508]">
                  Success Stories &amp; Recognition
                </span>
              </div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em]">
                Empowering Businesses to Move Forward
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#3D4C4B] lg:col-span-6 lg:pl-8">
              Our expert team has delivered over 300 consulting projects—enabling businesses across
              sectors to navigate challenges, align strategy with vision, and unlock lasting
              cross-border impact. We don’t just consult; we partner for real outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <motion.button
                key={cert.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45 }}
                onClick={() =>
                  onSelectImage({
                    src: cert.image,
                    title: cert.title,
                    caption: `${cert.issuer} · ${cert.code} (${cert.year})`,
                  })
                }
                className="group flex cursor-pointer flex-col overflow-hidden rounded border border-[#0F1919]/12 bg-[#FFFFFF] text-left transition-colors hover:border-[#8A6B0E]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECEAE2] p-3">
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className="h-full w-full rounded-sm object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1414]/75 text-[#F4F3EE] opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-label text-[10px] text-[#8A6B0E]">{cert.code}</span>
                    <span className="font-mono-label text-[10px] text-[#3D4C4B]">{cert.year}</span>
                  </div>
                  <h3 className="font-display mt-1.5 text-base font-semibold text-[#0F1919]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#3D4C4B]">{cert.issuer}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits of Joining & Chamber Film */}
      <section className="border-t border-[#0F1919]/10 bg-[#ECEAE2] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#8A6B0E]" aria-hidden="true" />
              <span className="font-mono-label text-[11px] font-medium text-[#6F5508]">
                Chamber Film &amp; Benefits
              </span>
            </div>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.15]">
              Benefits of joining the{' '}
              <em className="font-normal text-[#1F3130]">
                Trans Asian Chamber of Commerce &amp; Industry
              </em>
            </h2>

            <ul className="mt-8 space-y-4">
              {BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3.5 border-b border-[#0F1919]/10 pb-4 last:border-b-0"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F3130] text-[#DFBA4B]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] leading-relaxed text-[#0F1919] md:text-base">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={onOpenVideo}
              className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded border border-[#1F3130]/20 bg-[#0B1414] shadow-xl"
              aria-label="Play Trans Asian Chamber of Commerce official film"
            >
              <img
                src="/assets/images/hero/banner.jpg"
                alt="TACCI 25th Anniversary official film preview"
                className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1414]/80 via-[#0B1414]/25 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="play-pulse relative flex h-20 w-20 items-center justify-center rounded-full bg-[#C9A227] text-[#0B1414] shadow-2xl transition-transform duration-300 group-hover:scale-105">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-left">
                <div>
                  <div className="font-mono-label text-[10px] text-[#DFBA4B]">Official Film</div>
                  <div className="font-display text-lg font-medium text-[#F4F3EE]">
                    Business Through Friendship
                  </div>
                </div>
                <span className="font-mono-label rounded-sm bg-[#0B1414]/70 px-2.5 py-1 text-[10px] text-[#F4F3EE]">
                  HD Video
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Final Network CTA */}
      <section className="bg-[#1F3130] py-20 text-[#F4F3EE]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-10 lg:px-14">
          <div className="max-w-2xl">
            <span className="font-mono-label text-[11px] text-[#DFBA4B]">
              Vasudhaiva Kutumbakaam
            </span>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12]">
              Join a Thriving Business Network Today
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#C7D1D0]">
              Be part of a growing global community of entrepreneurs, diplomats, and professionals
              shaping the future of Asian commerce.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenInquiry('membership')}
            className="inline-flex h-12 shrink-0 cursor-pointer items-center gap-2.5 rounded-sm bg-[#C9A227] px-8 text-sm font-semibold text-[#0B1414] transition-colors hover:bg-[#DFBA4B]"
          >
            Become A Member
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
