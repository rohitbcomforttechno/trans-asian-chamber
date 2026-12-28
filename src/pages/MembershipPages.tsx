import React from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { BENEFITS } from '../data/tacciData';
import { MEMBERSHIP_TIERS } from '../data/pagesData';

interface MembershipPagesProps {
  mode: 'types' | 'benefits';
  onOpenInquiry: (tab: 'membership' | 'trade') => void;
}

export const MembershipPages: React.FC<MembershipPagesProps> = ({ mode, onOpenInquiry }) => {
  if (mode === 'benefits') {
    return (
      <div className="bg-[#07080a] text-[#f3f5f8]">
        <PageHero
          eyebrow="Membership Advantages"
          badge="70+ Countries"
          title="Unlock diplomatic"
          highlight="global access."
          description="Explore the practical trade, networking, delegation, and advisory benefits reserved exclusively for Trans Asian Chamber members."
        >
          <button
            type="button"
            onClick={() => onOpenInquiry('membership')}
            className="btn-press inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#f3f5f8] px-6 text-sm font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
          >
            Apply for Membership
            <ArrowRight className="h-4 w-4" />
          </button>
        </PageHero>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-6">
              {BENEFITS.map((b, i) => (
                <div
                  key={b}
                  className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#101318] p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#46b7ff]/15 font-mono text-xs font-bold text-[#8bf3e6]">
                    0{i + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#f3f5f8]">{b}</p>
                </div>
              ))}
            </div>
            <div className="lg:col-span-6">
              <div className="glow-ring overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101318]">
                <img
                  src="/assets/images/benefit-bg.png"
                  alt="TACCI Membership Benefits"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#07080a] text-[#f3f5f8]">
      <PageHero
        eyebrow="Membership Types"
        badge="Open for 2026"
        title="Choose your chamber"
        highlight="membership."
        description="Whether you are a founder, growing SME, global corporation, or international trade body, TACCI offers a membership category tailored to your ambitions."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MEMBERSHIP_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                tier.badge === 'Popular' || tier.badge === 'Premium'
                  ? 'glow-ring border-[#46b7ff]/40 bg-[#101318]'
                  : 'border-white/[0.08] bg-[#101318]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[#46b7ff]/40 bg-[#46b7ff]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#8bf3e6]">
                    {tier.badge}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase ${
                      tier.status === 'Closed' ? 'text-[#5b636e]' : 'text-emerald-400'
                    }`}
                  >
                    {tier.status}
                  </span>
                </div>
                <h2 className="font-display mt-4 text-2xl font-bold text-[#f3f5f8]">
                  {tier.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9aa2ad]">{tier.description}</p>
                <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-[#d1d5db]">
                      <Check className="h-4 w-4 shrink-0 text-[#46b7ff]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={tier.status === 'Closed'}
                onClick={() => onOpenInquiry('membership')}
                className={`btn-press mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold ${
                  tier.status === 'Closed'
                    ? 'cursor-not-allowed border border-white/10 bg-white/5 text-[#5b636e]'
                    : 'cursor-pointer bg-[#f3f5f8] text-[#07080a] hover:bg-[#8bf3e6]'
                }`}
              >
                {tier.status === 'Closed' ? (
                  'Legacy Tier (Closed)'
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    Apply Now
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
