import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { VIPS, VipEntry } from '../data/tacciData';

interface VipGallerySectionProps {
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
}

const FILTERS: Array<{ id: 'all' | VipEntry['category']; label: string }> = [
  { id: 'all', label: 'All Dignitaries (17)' },
  { id: 'diplomatic', label: 'Diplomatic Corps' },
  { id: 'civic', label: 'Civic & Leadership' },
  { id: 'culture', label: 'Arts & Culture' },
];

export const VipGallerySection: React.FC<VipGallerySectionProps> = ({ onSelectImage }) => {
  const [filter, setFilter] = useState<'all' | VipEntry['category']>('all');

  const visible = filter === 'all' ? VIPS : VIPS.filter((v) => v.category === filter);

  return (
    <section id="vips" className="bg-[#F8F7F3] py-20 text-[#0F1919] md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#8A6B0E]" aria-hidden="true" />
              <span className="font-mono-label text-[11px] font-medium text-[#8A6B0E]">
                Meet Our VIPs
              </span>
            </div>
            <h2 className="font-display max-w-[22ch] text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em]">
              International &amp; National Dignitaries
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter dignitaries by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`h-10 cursor-pointer rounded-sm border px-4 text-xs font-semibold transition-colors duration-200 md:text-sm ${
                    active
                      ? 'border-[#1F3130] bg-[#1F3130] text-[#F4F3EE]'
                      : 'border-[#0F1919]/16 bg-transparent text-[#3D4C4B] hover:border-[#1F3130] hover:text-[#0F1919]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((vip) => (
            <motion.button
              key={vip.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4 }}
              onClick={() =>
                onSelectImage({
                  src: vip.image,
                  title: vip.name,
                  caption: vip.caption,
                })
              }
              className="group flex cursor-pointer flex-col overflow-hidden rounded border border-[#0F1919]/12 bg-[#FFFFFF] text-left transition-colors duration-200 hover:border-[#8A6B0E]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#122020]">
                <img
                  src={vip.image}
                  alt={vip.caption}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1414]/70 text-[#F4F3EE] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono-label text-[10px] text-[#8A6B0E]">{vip.role}</span>
                <h3 className="font-display mt-1.5 text-lg font-semibold leading-snug text-[#0F1919]">
                  {vip.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3D4C4B]">
                  {vip.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
