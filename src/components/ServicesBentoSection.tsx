import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Check,
  Cpu,
  Handshake,
  Ship,
} from 'lucide-react';
import { SERVICES } from '../data/tacciData';

interface ServicesBentoSectionProps {
  onOpenInquiry: (defaultTab: 'membership' | 'trade') => void;
}

const serviceIcons = [Briefcase, Ship, Handshake, Cpu];

export const ServicesBentoSection: React.FC<ServicesBentoSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="services" className="bg-[#FFFFFF] py-20 text-[#1D1D1F] md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0066CC]">
              Advisory &amp; Facilitation
            </span>
            <h2 className="mt-3 text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
              Built for global ambition.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenInquiry('trade')}
            className="apple-press inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1D1D1F] px-6 text-sm font-medium text-white hover:bg-[#0066CC]"
          >
            Submit Trade Enquiry
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Apple Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = serviceIcons[i] ?? Briefcase;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ type: 'spring', bounce: 0, duration: 0.55, delay: i * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-[#F5F5F7] transition-all duration-300 hover:shadow-[0_18px_48px_rgba(0,0,0,0.08)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#1D1D1F]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-[#1D1D1F] shadow-md backdrop-blur-md">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                    {service.subtitle}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#6E6E73]">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-black/10 pt-5">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5 text-sm font-medium text-[#1D1D1F]">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1D1D1F] text-white">
                          <Check className="h-3 w-3" />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* High-Impact Trophy Membership Banner */}
        <div className="relative mt-10 overflow-hidden rounded-[32px] bg-[#000000]">
          <img
            src="/assets/images/services/banner.jpg"
            alt="TACCI Pillar of Hindustani Society trophies"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/35" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-8 py-14 md:flex-row md:items-center md:px-14 md:py-20">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F5C451]">
                Global Membership
              </span>
              <h3 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                Ready to elevate your business?
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#D1D5DB]">
                Connect with diplomatic offices, verified trade partners, and senior industrialists
                across 70+ countries.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenInquiry('membership')}
              className="apple-press inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-black hover:bg-[#F5C451]"
            >
              Become a Member
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
