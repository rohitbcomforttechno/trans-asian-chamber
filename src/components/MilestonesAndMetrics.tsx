import React from 'react';
import { motion } from 'framer-motion';
import { FUTURE_MILESTONES, METRICS } from '../data/tacciData';

export const MilestonesAndMetrics: React.FC = () => {
  return (
    <div>
      {/* Future Milestones */}
      <section
        id="milestones"
        className="border-t border-[#0F1919]/10 bg-[#F8F7F3] py-20 text-[#0F1919] md:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
          <div className="mb-14 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#8A6B0E]" aria-hidden="true" />
              <span className="font-mono-label text-[11px] font-medium text-[#8A6B0E]">
                Future Milestones
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em]">
              Industries &amp; Initiatives We Foster for Global Collaboration
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FUTURE_MILESTONES.map((item, i) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.05 }}
                className="flex flex-col rounded border border-[#0F1919]/12 bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#8A6B0E]"
              >
                <span className="font-mono-label text-xs font-medium text-[#8A6B0E]">
                  {item.number}
                </span>
                <h3 className="font-display mt-3 text-xl font-semibold text-[#0F1919]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#3D4C4B]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmospheric Metrics Band */}
      <section className="relative overflow-hidden bg-[#0B1414] py-20 text-[#F4F3EE] md:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-fixed bg-center opacity-22"
          style={{ backgroundImage: 'url(/assets/images/hero/banner.jpg)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1414]/94 via-[#1F3130]/88 to-[#0B1414]/94"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-8">
            {METRICS.map((m, idx) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col items-start border-l border-[#C9A227]/45 pl-5"
              >
                <div className="font-display text-4xl font-semibold text-[#F4F3EE] md:text-5xl">
                  {m.value.toLocaleString()}
                  <span className="text-[#DFBA4B]">{m.suffix}</span>
                </div>
                <div className="font-mono-label mt-2 text-[11px] text-[#C7D1D0]">
                  {m.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
