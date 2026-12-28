import React from 'react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  badge?: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  highlight,
  description,
  badge,
  children,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#07080a] pb-16 pt-36 sm:pb-20 sm:pt-40">
      <div className="tide-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
              {eyebrow}
            </span>
            {badge && (
              <span className="rounded-full border border-[#46b7ff]/40 bg-[#46b7ff]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#8bf3e6]">
                {badge}
              </span>
            )}
          </div>

          <h1 className="font-display mt-4 text-[clamp(2.35rem,5vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f3f5f8]">
            {title}{' '}
            {highlight && <span className="text-tide">{highlight}</span>}
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#9aa2ad] sm:text-base">
            {description}
          </p>

          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
};
