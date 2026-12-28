import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Sparkles } from 'lucide-react';
import { VIPS, VipEntry } from '../data/tacciData';

interface VipSliderSectionProps {
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
}

const FILTERS: Array<{ id: 'all' | VipEntry['category']; label: string }> = [
  { id: 'all', label: 'All (17)' },
  { id: 'diplomatic', label: 'Diplomatic Corps' },
  { id: 'civic', label: 'Civic Leaders' },
  { id: 'culture', label: 'Arts & Culture' },
];

export const VipSliderSection: React.FC<VipSliderSectionProps> = ({ onSelectImage }) => {
  const [filter, setFilter] = useState<'all' | VipEntry['category']>('all');
  const trackRef = useRef<HTMLDivElement>(null);

  const visible = filter === 'all' ? VIPS : VIPS.filter((v) => v.category === filter);

  const scrollByCard = (dir: number) => {
    if (!trackRef.current) return;
    const step = Math.min(460, trackRef.current.clientWidth * 0.82);
    trackRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="vips"
      className="rounded-t-[36px] bg-[#F5F5F7] py-20 text-[#1D1D1F] md:rounded-t-[48px] md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#9A6F08]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Global Diplomatic Circle</span>
            </div>
            <h2 className="mt-3 text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
              Meet Our Dignitaries.
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#6E6E73] md:text-lg">
              Ambassadors, commissioners, Padmashree awardees, and cultural luminaries shaping
              international collaboration with TACCI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                  }}
                  className={`apple-press h-10 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors md:text-sm ${
                    active
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-white text-[#6E6E73] hover:bg-black/5 hover:text-[#1D1D1F]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Apple-Style Image Slider */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {visible.map((vip) => (
            <motion.button
              key={vip.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
              onClick={() =>
                onSelectImage({
                  src: vip.image,
                  title: vip.name,
                  caption: vip.caption,
                })
              }
              className="apple-card-light group flex w-[300px] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-3xl text-left transition-all duration-300 sm:w-[360px] md:w-[400px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5E5EA]">
                <img
                  src={vip.image}
                  alt={vip.caption}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6F08]">
                  {vip.role}
                </span>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#1D1D1F]">
                  {vip.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6E6E73]">
                  {vip.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Crisp Slider Arrow Controls */}
        <div className="mt-6 flex items-center justify-between">
          <span className="text-xs font-medium text-[#6E6E73]">
            Showing {visible.length} curated moments · Swipe or use arrows
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous dignitary slide"
              className="apple-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#1D1D1F] shadow-sm hover:bg-[#1D1D1F] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next dignitary slide"
              className="apple-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#1D1D1F] shadow-sm hover:bg-[#1D1D1F] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
