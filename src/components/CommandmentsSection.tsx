import React from 'react';
import { motion } from 'framer-motion';
import { TEN_COMMANDMENTS } from '../data/tacciData';

export const CommandmentsSection: React.FC = () => {
  return (
    <section
      id="commandments"
      className="border-t border-[#0F1919]/10 bg-[#0B1414] py-20 text-[#F4F3EE] md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C9A227]" aria-hidden="true" />
              <span className="font-mono-label text-[11px] font-medium text-[#DFBA4B]">
                Founding Charter
              </span>
            </div>
            <h2 className="font-display max-w-[20ch] text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em]">
              Ten Commandments <em className="font-normal text-[#DFBA4B]">(Dashaadnyaas)</em>
            </h2>
          </div>
          <p className="max-w-[48ch] text-sm leading-relaxed text-[#A6B5B4] md:text-base">
            The ten enduring principles guiding TACCI’s commitment to fair international trade,
            ecological responsibility, quality manufacturing, and human progress.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded border border-[#F4F3EE]/12 bg-[#F4F3EE]/12 md:grid-cols-2">
          {TEN_COMMANDMENTS.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
              className="group flex gap-5 bg-[#0F1B1B] p-7 transition-colors duration-200 hover:bg-[#142424] md:p-8"
            >
              <span className="font-mono-label pt-1 text-sm font-medium text-[#C9A227]">
                {item.number}
              </span>
              <div>
                <h3 className="font-display text-lg font-medium text-[#F4F3EE] transition-colors group-hover:text-[#DFBA4B] md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A6B5B4] md:text-[15px]">
                  {item.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
