import React from 'react';
import { Expand, Play } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  BUDGET_EVENT_IMAGES,
  NEWS_ITEMS,
  PAST_EVENT_IMAGES,
  SILVER_JUBILEE_IMAGES,
} from '../data/pagesData';

interface EventsArchivePagesProps {
  mode: 'past' | 'budget' | 'silver' | 'anniversary' | 'action' | 'news';
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
  onOpenVideo: () => void;
}

export const EventsArchivePages: React.FC<EventsArchivePagesProps> = ({
  mode,
  onSelectImage,
  onOpenVideo,
}) => {
  if (mode === 'news') {
    return (
      <div className="bg-[#07080a] text-[#f3f5f8]">
        <PageHero
          eyebrow="Press & Media"
          badge={`${NEWS_ITEMS.length} Stories`}
          title="News &"
          highlight="coverage."
          description="Read highlights covering TACCI's bilateral trade dialogues, investment missions, MSME initiatives, and international press coverage."
        />
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
          <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {NEWS_ITEMS.map((item) => (
              <article key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectImage({ src: item.image, title: item.title, caption: item.excerpt })}
                  className="cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#46b7ff]/45"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </button>
                <span className="mt-4 font-mono text-[10px] uppercase tracking-widest text-[#8bf3e6]">
                  {item.category}
                </span>
                <h2 className="mt-1.5 text-lg font-semibold leading-snug text-[#f3f5f8]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9aa2ad]">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (mode === 'anniversary' || mode === 'action') {
    const isAction = mode === 'action';
    return (
      <div className="bg-[#07080a] text-[#f3f5f8]">
        <PageHero
          eyebrow={isAction ? 'Chamber in Action' : '27th Anniversary'}
          badge={isAction ? '25+ Years' : '2026 Celebration'}
          title={isAction ? 'TACCI in' : '27 years of'}
          highlight={isAction ? 'action.' : 'global trade.'}
          description={
            isAction
              ? 'From bilateral delegations and diplomatic receptions to industry conclaves, witness the chamber driving business through friendship.'
              : 'Celebrating 27 glorious years of empowering entrepreneurs, industrialists, and international partnerships from Mumbai to the world.'
          }
        >
          <button
            type="button"
            onClick={onOpenVideo}
            className="btn-press inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#f3f5f8] px-6 text-sm font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
          >
            <Play className="h-4 w-4 fill-current" />
            Watch Chamber Film
          </button>
        </PageHero>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="glow-ring overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101318]">
                <img
                  src={isAction ? '/assets/images/hero/banner3.jpg' : '/assets/images/pdf/27_anniversary.jpeg'}
                  alt={isAction ? 'TACCI in Action' : '27th Anniversary Celebration'}
                  className="w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-4 lg:col-span-6">
              <span className="font-mono-eyebrow text-[11px] font-bold text-[#8bf3e6]">
                Milestone Highlight
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                {isAction ? 'Turning Diplomacy into Commerce' : 'Celebrating a Global Legacy'}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#9aa2ad]">
                Since 1999, TACCI has welcomed ambassadors, consul generals, cabinet ministers,
                Padmashree awardees, and business leaders from across 70+ nations—fostering enduring
                friendships that unlock legitimate export, import, and technology transfer opportunities.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {['/assets/images/hero/banner.jpg', '/assets/images/hero/banner1.jpg'].map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => onSelectImage({ src: img, title: 'TACCI Celebration', caption: 'Official Chamber Event' })}
                    className="cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08]"
                  >
                    <img src={img} alt="TACCI Event" className="aspect-[16/10] w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const config =
    mode === 'past'
      ? {
          eyebrow: 'Event Archive',
          badge: `${PAST_EVENT_IMAGES.length} Photos`,
          title: 'Past',
          highlight: 'events.',
          desc: 'Photographs from international delegations, Canada Event 2026, diplomatic summits, and trade conclaves hosted by TACCI.',
          images: PAST_EVENT_IMAGES,
        }
      : mode === 'budget'
      ? {
          eyebrow: 'Economic Forums',
          badge: `${BUDGET_EVENT_IMAGES.length} Summits`,
          title: 'Budget',
          highlight: 'events.',
          desc: 'Annual Union Budget analysis meetings (2025–2026) bringing economists, industrialists, and policy thinkers together.',
          images: BUDGET_EVENT_IMAGES,
        }
      : {
          eyebrow: '25 Glorious Years',
          badge: `${SILVER_JUBILEE_IMAGES.length} Archive Photos`,
          title: 'Silver Jubilee',
          highlight: 'archive.',
          desc: 'Relive the afternoon and evening sessions of TACCI’s landmark Silver Jubilee celebration in Mumbai.',
          images: SILVER_JUBILEE_IMAGES,
        };

  return (
    <div className="bg-[#07080a] text-[#f3f5f8]">
      <PageHero
        eyebrow={config.eyebrow}
        badge={config.badge}
        title={config.title}
        highlight={config.highlight}
        description={config.desc}
      />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {config.images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() =>
                onSelectImage({
                  src,
                  title: `${config.title} ${config.highlight} · #${i + 1}`,
                  caption: config.desc,
                })
              }
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318] transition-all duration-500 hover:-translate-y-1 hover:border-[#46b7ff]/45"
            >
              <img
                src={src}
                alt={`${config.title} ${i + 1}`}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
