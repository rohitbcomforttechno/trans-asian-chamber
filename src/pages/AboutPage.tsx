import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Globe2, HeartPulse, Landmark, Leaf, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CERTIFICATIONS, TEN_COMMANDMENTS } from '../data/tacciData';
import { OFFICE_IMAGES } from '../data/pagesData';
import { AnimatedCounter } from '../components/AnimatedCounter';

const commandmentIcons = [
  Globe2, Compass, ShieldCheck, Leaf, Sparkles, Award, Users, Landmark, Landmark, HeartPulse,
];

interface AboutPageProps {
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onSelectImage }) => {
  return (
    <div className="bg-[#07080a] text-[#f3f5f8]">
      <PageHero
        eyebrow="About TACCI · Est. 1999"
        badge="Non-Profit NGO"
        title="Bridging markets with"
        highlight="friendship."
        description="Founded on 24 February 1999 in Mumbai, the Trans Asian Chamber of Commerce & Industry connects entrepreneurs, industrialists, and diplomatic missions across 70+ nations under the timeless ethos of Vasudhaiva Kutumbakaam."
      >
        <Link
          to="/leadership-board"
          className="btn-press inline-flex h-11 items-center gap-2 rounded-full bg-[#f3f5f8] px-6 text-sm font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
        >
          Governing Councils
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/membership-types"
          className="btn-press inline-flex h-11 items-center gap-2 rounded-full border border-[#46b7ff]/35 bg-[#46b7ff]/[0.07] px-6 text-sm font-medium text-[#f3f5f8] hover:border-[#46b7ff]/60"
        >
          Become a Member
        </Link>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101318]">
              <img
                src="/assets/images/about/image.jpg"
                alt="TACCI Delegates"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
          </div>
          <div className="space-y-5 lg:col-span-6">
            <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
              Our Philosophy
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              Vasudhaiva Kutumbakaam
            </h2>
            <p className="text-[15px] leading-relaxed text-[#9aa2ad]">
              “All people are members of one global family.” Over the past 26+ years, TACCI has
              fostered fair business practices between developed and developing nations, championed
              ecological responsibility, and built lasting diplomatic trust across continents.
            </p>
            <div className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
              <div>
                <div className="font-display text-3xl font-extrabold text-[#f3f5f8]">
                  <AnimatedCounter value={26} suffix="+" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#9aa2ad]">Years</div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-[#46b7ff]">
                  <AnimatedCounter value={70} suffix="+" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#9aa2ad]">Countries</div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-[#8bf3e6]">
                  <AnimatedCounter value={1200} suffix="+" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#9aa2ad]">Members</div>
              </div>
            </div>
          </div>
        </div>

        {/* Office Team */}
        {OFFICE_IMAGES.length > 0 && (
          <div className="mt-20">
            <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
              Secretariat &amp; Leadership
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.03em]">
              Mumbai Headquarters Office
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {OFFICE_IMAGES.map((img) => {
                const label = img.split('/').pop()?.replace(/\.\w+$/, '').replace(/[-_]/g, ' ') || 'TACCI Office';
                return (
                  <button
                    key={img}
                    type="button"
                    onClick={() => onSelectImage({ src: img, title: label, caption: 'TACCI Secretariat · Mumbai HQ' })}
                    className="group cursor-pointer text-left"
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#46b7ff]/45">
                      <img src={img} alt={label} className="aspect-[4/5] w-full object-cover object-top" />
                    </div>
                    <div className="mt-3 text-sm font-semibold capitalize text-[#f3f5f8]">{label}</div>
                    <div className="text-xs text-[#9aa2ad]">TACCI Secretariat</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Ten Commandments */}
        <div className="mt-20">
          <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
            Founding Charter
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.03em]">
            Ten Commandments (Dashaadnyaas)
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {TEN_COMMANDMENTS.map((item, idx) => {
              const Icon = commandmentIcons[idx] ?? Globe2;
              return (
                <div
                  key={item.number}
                  className="flex gap-4 rounded-2xl border border-white/[0.08] bg-[#101318] p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#46b7ff]/30 bg-[#46b7ff]/10 text-[#8bf3e6]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#46b7ff]">{item.number}</span>
                      <h3 className="text-[15px] font-semibold text-[#f3f5f8]">{item.title}</h3>
                    </div>
                    <p className="mt-1 text-sm text-[#9aa2ad]">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-20">
          <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
            Accreditation
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.03em]">
            Certificates &amp; Honours
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectImage({ src: c.image, title: c.title, caption: `${c.issuer} (${c.year})` })}
                className="group cursor-pointer text-left"
              >
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318] p-2 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#46b7ff]/45">
                  <img src={c.image} alt={c.title} className="aspect-[3/4] w-full rounded-xl object-cover object-top" />
                </div>
                <div className="mt-3 font-mono text-[10px] text-[#8bf3e6]">{c.code}</div>
                <div className="mt-0.5 text-sm font-semibold text-[#f3f5f8]">{c.title}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
