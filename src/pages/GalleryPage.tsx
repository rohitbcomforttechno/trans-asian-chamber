import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FULL_GALLERY } from '../data/pagesData';

interface GalleryPageProps {
  onSelectImage: (img: { src: string; title: string; caption: string }) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onSelectImage }) => {
  const [filter, setFilter] = useState('all');

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    FULL_GALLERY.forEach((g) => counts.set(g.category, (counts.get(g.category) ?? 0) + 1));
    return ['all', ...Array.from(counts.keys()).sort()];
  }, []);

  const visible = filter === 'all' ? FULL_GALLERY : FULL_GALLERY.filter((g) => g.category === filter);

  return (
    <div className="bg-[#07080a] text-[#f3f5f8]">
      <PageHero
        eyebrow="Photo Archive · 1999 — Today"
        badge={`${FULL_GALLERY.length} Photos`}
        title="Cherished memories that"
        highlight="last forever."
        description="Browse every downloaded photograph across TACCI's international summits, diplomatic visits, Silver Jubilee, Budget events, leadership boards, and awards."
      >
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`btn-press h-9 cursor-pointer rounded-full px-3.5 text-xs font-semibold capitalize ${
                filter === cat
                  ? 'bg-[#f3f5f8] text-[#07080a]'
                  : 'border border-white/14 bg-[#101318] text-[#9aa2ad] hover:text-[#f3f5f8]'
              }`}
            >
              {cat.replace(/[_-]/g, ' ')}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((photo) => (
            <button
              key={photo.src}
              type="button"
              onClick={() =>
                onSelectImage({
                  src: photo.src,
                  title: photo.label,
                  caption: `TACCI Archive · ${photo.category.replace(/[_-]/g, ' ')}`,
                })
              }
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318] text-left transition-all duration-500 hover:-translate-y-1 hover:border-[#46b7ff]/45"
            >
              <img
                src={photo.src}
                alt={photo.label}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>
              <div className="p-3">
                <div className="truncate text-xs font-medium text-[#f3f5f8]">{photo.label}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#8bf3e6]">
                  {photo.category.replace(/[_-]/g, ' ')}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
