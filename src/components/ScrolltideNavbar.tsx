import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight, Sparkles } from 'lucide-react';

interface ScrolltideNavbarProps {
  onOpenInquiry: (defaultTab: 'membership' | 'trade') => void;
}

const DROPDOWNS = {
  about: [
    { label: 'About Us', to: '/about', desc: 'Mission, history & founding charter' },
    { label: 'Governing Councils', to: '/leadership-board', desc: 'Executive board & global chairs' },
    { label: 'Photo Gallery', to: '/my-gallery', desc: 'Summits, felicitations & archive' },
    { label: 'TACCI Action', to: '/tacci-action', desc: 'Active global chamber initiatives' },
    { label: '27th Anniversary', to: '/27thanniversary-celebration', desc: 'Celebration highlights & brochure' },
    { label: 'Silver Jubilee', to: '/silver-jubilee', desc: '25 glorious years of friendship' },
  ],
  membership: [
    { label: 'Membership Types', to: '/membership-types', desc: 'Tiers & eligibility criteria' },
    { label: 'Member Benefits', to: '/membership-benefit', desc: 'Diplomatic & trade advantages' },
  ],
  events: [
    { label: 'Past Events', to: '/past-events', desc: 'Conclaves & global delegations' },
    { label: 'Budget Events', to: '/budget-event', desc: 'Annual economic & policy forums' },
    { label: 'News & Updates', to: '/our-news', desc: 'Press releases & chamber stories' },
  ],
  trade: [
    { label: 'Export Enquiries', to: '/export-inqury', desc: 'Verified overseas buyer leads' },
    { label: 'Import Enquiries', to: '/import-inqury', desc: 'Direct supplier partnerships' },
    { label: 'Business Opportunities', to: '/business-opportunity', desc: 'Joint ventures & alliances' },
    { label: 'Suggestions', to: '/suggestions', desc: 'Share chamber recommendations' },
    { label: 'Complaints', to: '/complaints', desc: 'Submit formal grievance review' },
  ],
};

export const ScrolltideNavbar: React.FC<ScrolltideNavbarProps> = ({ onOpenInquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scrolltide-style Announcement Gradient Bar */}
      <div className="bg-tide-gradient grain relative flex h-8 items-center justify-center px-4 text-[11px] font-medium text-[#04121f]">
        <div className="flex items-center gap-2 truncate">
          <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#04121f]" />
          <span className="font-mono font-bold uppercase tracking-wider">Est. 1999</span>
          <span className="hidden opacity-60 sm:inline">·</span>
          <span className="truncate font-semibold">
            27th Anniversary — Business Through Friendship across 70+ Nations
          </span>
          <Link
            to="/27thanniversary-celebration"
            className="hidden items-center gap-0.5 rounded-full bg-[#04121f]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-colors hover:bg-[#04121f]/25 md:inline-flex"
          >
            Explore
            <ArrowUpRight className="h-2.5 w-2.5" />
          </Link>
        </div>
      </div>

      {/* Main Translucent Sticky Navbar */}
      <nav
        aria-label="Primary Navigation"
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-white/10 bg-[#07080a]/85 backdrop-blur-xl'
            : 'border-white/[0.06] bg-[#07080a]/45 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2.5 text-[#f3f5f8]">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-[#101318] p-1 transition-colors group-hover:border-[#46b7ff]/50">
              <img
                src="/assets/images/logo/transLogo.png"
                alt="TACCI Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-bold tracking-tight">TACCI</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8bf3e6]">
                Global Chamber
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 xl:flex">
            <Link
              to="/"
              className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                location.pathname === '/'
                  ? 'bg-white/10 text-[#f3f5f8]'
                  : 'text-[#9aa2ad] hover:text-[#f3f5f8]'
              }`}
            >
              Home
            </Link>

            {(
              [
                ['about', 'About'],
                ['membership', 'Membership'],
                ['events', 'Events'],
                ['trade', 'Trade'],
              ] as const
            ).map(([key, label]) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setActiveDropdown(key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown((prev) => (prev === key ? null : key))}
                  className="flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-medium text-[#9aa2ad] transition-colors hover:text-[#f3f5f8]"
                >
                  {label}
                  {key === 'events' && (
                    <span className="ml-0.5 rounded bg-orange-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-orange-300">
                      New
                    </span>
                  )}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </button>

                {activeDropdown === key && (
                  <div className="absolute left-0 top-full w-72 pt-2">
                    <div className="glass rounded-2xl p-2 shadow-2xl">
                      {DROPDOWNS[key].map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="group/item flex flex-col rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/[0.06]"
                        >
                          <span className="flex items-center justify-between text-[13px] font-semibold text-[#f3f5f8] group-hover/item:text-[#8bf3e6]">
                            {item.label}
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover/item:opacity-100" />
                          </span>
                          <span className="mt-0.5 text-[11px] text-[#9aa2ad]">{item.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <Link
              to="/my-gallery"
              className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                location.pathname === '/my-gallery'
                  ? 'bg-white/10 text-[#f3f5f8]'
                  : 'text-[#9aa2ad] hover:text-[#f3f5f8]'
              }`}
            >
              Gallery
            </Link>

            <Link
              to="/contact"
              className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                location.pathname === '/contact'
                  ? 'bg-white/10 text-[#f3f5f8]'
                  : 'text-[#9aa2ad] hover:text-[#f3f5f8]'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Right CTAs */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/membership-types"
              className="hidden rounded-full px-3.5 py-2 text-[13px] font-medium text-[#9aa2ad] transition-colors hover:text-[#f3f5f8] sm:inline-flex"
            >
              Membership
            </Link>
            <button
              type="button"
              onClick={() => onOpenInquiry('membership')}
              className="btn-press inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#f3f5f8] px-4 text-[13px] font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Join TACCI</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#101318] text-[#f3f5f8] xl:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="max-h-[calc(100vh-6rem)] overflow-y-auto border-t border-white/10 bg-[#07080a]/98 px-5 py-6 backdrop-blur-xl xl:hidden">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {Object.entries(DROPDOWNS).map(([group, items]) => (
                <div key={group}>
                  <div className="font-mono-eyebrow mb-2 text-[10px] text-[#8bf3e6]">
                    {group}
                  </div>
                  <div className="flex flex-col gap-1">
                    {items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="rounded-xl px-3 py-2 text-sm font-medium text-[#f3f5f8] transition-colors hover:bg-white/[0.06] hover:text-[#46b7ff]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              <Link
                to="/contact"
                className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-white/14 text-sm font-medium text-[#f3f5f8]"
              >
                Contact HQ
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry('membership');
                }}
                className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center rounded-full bg-[#f3f5f8] text-sm font-semibold text-[#07080a]"
              >
                Become a Member
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
