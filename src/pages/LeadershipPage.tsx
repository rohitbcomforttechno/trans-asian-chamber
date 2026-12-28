import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ADVISORS,
  COMMITTEE_MEMBERS,
  OFFICE_BEARERS,
  WORKING_TEAM,
  LeadershipMember,
} from '../data/pagesData';

interface LeadershipPageProps {
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
}

const TABS: Array<{ id: string; label: string; items: LeadershipMember[] }> = [
  { id: 'all', label: 'All Councils', items: [...OFFICE_BEARERS, ...ADVISORS, ...WORKING_TEAM, ...COMMITTEE_MEMBERS] },
  { id: 'bearers', label: `Office Bearers (${OFFICE_BEARERS.length})`, items: OFFICE_BEARERS },
  { id: 'advisors', label: `Advisors (${ADVISORS.length})`, items: ADVISORS },
  { id: 'working', label: `Executive Team (${WORKING_TEAM.length})`, items: WORKING_TEAM },
  { id: 'committee', label: `Committee (${COMMITTEE_MEMBERS.length})`, items: COMMITTEE_MEMBERS },
];

export const LeadershipPage: React.FC<LeadershipPageProps> = ({ onSelectImage }) => {
  const [tab, setTab] = useState('all');
  const active = TABS.find((t) => t.id === tab) ?? TABS[0];

  return (
    <div className="bg-[#07080a] text-[#f3f5f8]">
      <PageHero
        eyebrow="Governing Councils"
        badge={`${TABS[0].items.length} Leaders`}
        title="Leadership guiding"
        highlight="global trade."
        description="Meet the diplomats, advisors, office bearers, committee chairs, and executive members steering the Trans Asian Chamber of Commerce & Industry."
      >
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`btn-press h-9 cursor-pointer rounded-full px-4 text-xs font-semibold ${
                tab === t.id
                  ? 'bg-[#f3f5f8] text-[#07080a]'
                  : 'border border-white/14 bg-[#101318] text-[#9aa2ad] hover:text-[#f3f5f8]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {active.items.map((member) => (
            <button
              key={member.image}
              type="button"
              onClick={() =>
                onSelectImage({
                  src: member.image,
                  title: member.name,
                  caption: member.role,
                })
              }
              className="group flex cursor-pointer flex-col text-left"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#46b7ff]/45">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-3.5 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-semibold tracking-tight text-[#f3f5f8]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#8bf3e6]">{member.role}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
