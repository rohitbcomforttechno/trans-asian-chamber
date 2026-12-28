import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { PERSONALITIES_GALLERY, SERVICES } from '../data/tacciData';

interface ServicesAndPersonalitiesProps {
  onOpenInquiry: (defaultTab: 'membership' | 'trade') => void;
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
}

export const ServicesAndPersonalities: React.FC<ServicesAndPersonalitiesProps> = ({
  onOpenInquiry,
  onSelectImage,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (dir: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#ECEAE2] text-[#0F1919]">
      {/* Services Section */}
      <section id="services" className="border-t border-[#0F1919]/10 py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#8A6B0E]" aria-hidden="true" />
                <span className="font-mono-label text-[11px] font-medium text-[#6F5508]">
                  Check Our Services
                </span>
              </div>
              <h2 className="font-display max-w-[20ch] text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em]">
                Premium Business Solutions for Global Growth
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenInquiry('trade')}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-sm border border-[#1F3130] px-5 text-sm font-semibold text-[#1F3130] transition-colors hover:bg-[#1F3130] hover:text-[#F4F3EE]"
            >
              Submit Trade Enquiry
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service, i) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group flex flex-col overflow-hidden rounded border border-[#0F1919]/12 bg-[#FFFFFF] transition-colors hover:border-[#1F3130]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#122020]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="font-mono-label absolute left-4 top-4 rounded-sm bg-[#0B1414]/82 px-2.5 py-1 text-[10px] text-[#DFBA4B] backdrop-blur-sm">
                    {service.index} · {service.subtitle}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="font-display text-2xl font-semibold text-[#0F1919]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#3D4C4B]">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#0F1919]/10 pt-5">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#1F3130]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6B0E]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Ready to Elevate CTA Banner */}
          <div className="relative mt-12 overflow-hidden rounded border border-[#1F3130]/20 bg-[#0B1414]">
            <img
              src="/assets/images/services/banner.jpg"
              alt="TACCI Pillar of Hindustani Society commemorative trophies"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1414] via-[#0B1414]/85 to-[#0B1414]/45" />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-7 py-12 md:flex-row md:items-center md:px-12 md:py-16">
              <div className="max-w-xl">
                <span className="font-mono-label text-[11px] text-[#DFBA4B]">
                  Global Membership
                </span>
                <h3 className="font-display mt-3 text-3xl font-medium leading-tight text-[#F4F3EE] md:text-4xl">
                  Ready to Elevate Your Business?
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#C7D1D0]">
                  Join the Trans Asian Chamber of Commerce &amp; Industry and gain access to expert
                  consulting, global trade networks, and collaborative partnerships across 70+
                  countries.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenInquiry('membership')}
                className="inline-flex h-12 shrink-0 cursor-pointer items-center gap-2.5 rounded-sm bg-[#C9A227] px-7 text-sm font-semibold text-[#0B1414] transition-colors hover:bg-[#DFBA4B]"
              >
                Become a Member Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Distinguished Personalities Horizontal Gallery */}
      <section className="border-t border-[#0F1919]/10 bg-[#FFFFFF] py-20 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#8A6B0E]" aria-hidden="true" />
                <span className="font-mono-label text-[11px] font-medium text-[#6F5508]">
                  Felicitations &amp; Honours
                </span>
              </div>
              <h2 className="font-display max-w-[24ch] text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.15]">
                Celebrating Distinguished Personalities
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollGallery(-1)}
                aria-label="Scroll felicitations gallery left"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0F1919]/20 text-[#0F1919] transition-colors hover:border-[#1F3130] hover:bg-[#1F3130] hover:text-[#F4F3EE]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollGallery(1)}
                aria-label="Scroll felicitations gallery right"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0F1919]/20 text-[#0F1919] transition-colors hover:border-[#1F3130] hover:bg-[#1F3130] hover:text-[#F4F3EE]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="gallery-scroll flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5"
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
                className="group relative w-[280px] shrink-0 snap-start cursor-pointer overflow-hidden rounded border border-[#0F1919]/12 bg-[#122020] text-left sm:w-[320px]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={person.image}
                    alt={person.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1414]/85 via-transparent to-transparent" />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1414]/70 text-[#F4F3EE] opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="font-mono-label text-[10px] text-[#DFBA4B]">{person.subtitle}</div>
                  <div className="font-display mt-0.5 text-base font-medium text-[#F4F3EE]">
                    {person.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
