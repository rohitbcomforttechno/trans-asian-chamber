import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Users, Globe, Download } from 'lucide-react';
import { PILLARS } from '../data/tacciData';

interface PillarsAndAboutProps {
  onOpenBrochure: () => void;
}

const iconMap = {
  compass: Compass,
  users: Users,
  globe: Globe,
};

export const PillarsAndAbout: React.FC<PillarsAndAboutProps> = ({ onOpenBrochure }) => {
  return (
    <div className="bg-[#F8F7F3] text-[#0F1919]">
      {/* Core Pillars Strip */}
      <section className="border-b border-[#0F1919]/10 bg-[#ECEAE2] py-14 md:py-16">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#0F1919]/12">
            {PILLARS.map((pillar, i) => {
              const Icon = iconMap[pillar.icon];
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex flex-col md:px-8 first:md:pl-0 last:md:pr-0"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded border border-[#1F3130]/18 bg-[#FFFFFF] text-[#1F3130]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-label text-[11px] text-[#8A6B0E]">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F1919]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#3D4C4B]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          {/* Left Photography Composition */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65 }}
            className="relative lg:col-span-6"
          >
            <div className="overflow-hidden rounded border border-[#0F1919]/12 bg-[#122020]">
              <img
                src="/assets/images/about/image.jpg"
                alt="TACCI international delegates and members gathered at an official chamber summit"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>

            {/* Inset Founder Portrait */}
            <div className="mt-5 grid grid-cols-12 items-center gap-5 sm:mt-0 sm:block">
              <div className="col-span-5 overflow-hidden rounded border-4 border-[#F8F7F3] bg-[#0B1414] shadow-xl sm:absolute sm:-bottom-10 sm:right-6 sm:w-44 md:w-48">
                <img
                  src="/assets/images/about/image1.jpg"
                  alt="Dr. Sanjay Bhide, Founder and Convenor of TACCI"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>

              <div className="col-span-7 rounded border border-[#1F3130]/15 bg-[#1F3130] p-5 text-[#F4F3EE] sm:absolute sm:-left-4 sm:bottom-6 sm:max-w-[230px]">
                <div className="font-mono-label text-[10px] text-[#DFBA4B]">Established</div>
                <div className="font-display mt-1 text-3xl font-semibold">24 Feb 1999</div>
                <p className="mt-1 text-xs leading-relaxed text-[#C7D1D0]">
                  Dr. Sanjay Bhide, Founder &amp; Convenor, Mumbai
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col items-start lg:col-span-6 lg:pl-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#8A6B0E]" aria-hidden="true" />
              <span className="font-mono-label text-[11px] font-medium text-[#8A6B0E]">
                About TACCI
              </span>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#0F1919]">
              Empowering Your Vision, Fueling Your Growth
            </h2>

            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[#3D4C4B] md:text-[17px]">
              Founded on 24 February 1999, the Trans Asian Chamber of Commerce &amp; Industry
              promotes trusted trade practices, mutual respect, and sustainable global partnerships.
              As a non-governmental, non-profit chamber, we connect businesses across 70+ countries
              for shared growth and international development.
            </p>

            {/* Cultural Motto Callout */}
            <blockquote className="mt-7 w-full border-l-2 border-[#C9A227] bg-[#ECEAE2] px-5 py-4">
              <p className="font-display text-lg italic text-[#0F1919]">
                Vasudhaiva Kutumbakaam &nbsp;॥ वसुधैव कुटुंबकम् ॥
              </p>
              <footer className="mt-1 text-sm text-[#3D4C4B]">
                “All people are members of one global family.”
              </footer>
            </blockquote>

            {/* Stats Row */}
            <div className="mt-8 grid w-full grid-cols-3 gap-5 border-y border-[#0F1919]/12 py-6">
              <div>
                <div className="font-display text-3xl font-semibold text-[#1F3130] md:text-4xl">
                  26+
                </div>
                <div className="mt-1 text-xs font-medium text-[#3D4C4B] md:text-sm">
                  Years of Trade
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1F3130] md:text-4xl">
                  70+
                </div>
                <div className="mt-1 text-xs font-medium text-[#3D4C4B] md:text-sm">
                  Global Nations
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1F3130] md:text-4xl">
                  1,200+
                </div>
                <div className="mt-1 text-xs font-medium text-[#3D4C4B] md:text-sm">
                  Active Members
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenBrochure}
              className="mt-8 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-sm bg-[#1F3130] px-7 text-sm font-semibold text-[#F4F3EE] transition-colors duration-200 hover:bg-[#2A4544]"
            >
              <Download className="h-4 w-4 text-[#DFBA4B]" />
              Download Chamber Brochure
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
