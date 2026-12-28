import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, ArrowUp } from 'lucide-react';
import { CONTACT_INFO } from '../data/tacciData';

export const ScrolltideFooter: React.FC = () => {
  return (
    <footer className="grain relative overflow-hidden border-t border-white/[0.08] bg-[#07080a] text-[#f3f5f8]">
      {/* Signature Scrolltide horizontal wave line */}
      <div
        className="pointer-events-none h-px w-full bg-[linear-gradient(90deg,rgba(139,243,230,0)_0%,rgba(70,183,255,0.9)_50%,rgba(46,125,255,0)_100%)]"
        aria-hidden="true"
      />
      <div className="tide-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-24">
        {/* Big Editorial CTA Header */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 border-b border-white/[0.08] pb-14 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-eyebrow text-[11px] text-[#8bf3e6]">
              Start Shipping Globally
            </span>
            <h2 className="font-display mt-3 max-w-2xl text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#f3f5f8]">
              Business through <span className="text-tide">friendship.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/membership-types"
              className="btn-press inline-flex h-12 items-center gap-2 rounded-full bg-[#f3f5f8] px-7 text-sm font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
            >
              Explore Membership
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="btn-press inline-flex h-12 items-center gap-2 rounded-full border border-[#46b7ff]/35 bg-[#46b7ff]/[0.07] px-7 text-sm font-medium text-[#f3f5f8] hover:border-[#46b7ff]/60 hover:bg-[#46b7ff]/[0.14]"
            >
              Contact Mumbai HQ
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#101318] p-1">
                <img
                  src="/assets/images/logo/transLogo.png"
                  alt="TACCI Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-base font-bold text-[#f3f5f8]">
                  Trans Asian Chamber
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8bf3e6]">
                  of Commerce &amp; Industry
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9aa2ad]">
              Non-governmental, non-profit international chamber connecting businesses across 70+
              countries since 24 February 1999.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {CONTACT_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-white/12 bg-[#101318] px-3 text-xs font-medium text-[#9aa2ad] transition-colors hover:border-[#46b7ff]/50 hover:text-[#f3f5f8]"
                >
                  {s.name}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono-eyebrow text-[11px] text-[#8bf3e6]">Chamber</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9aa2ad]">
              <li><Link to="/about" className="hover:text-[#f3f5f8]">About Us</Link></li>
              <li><Link to="/leadership-board" className="hover:text-[#f3f5f8]">Governing Councils</Link></li>
              <li><Link to="/my-gallery" className="hover:text-[#f3f5f8]">Gallery</Link></li>
              <li><Link to="/tacci-action" className="hover:text-[#f3f5f8]">TACCI Action</Link></li>
              <li><Link to="/27thanniversary-celebration" className="hover:text-[#f3f5f8]">27th Anniversary</Link></li>
              <li><Link to="/silver-jubilee" className="hover:text-[#f3f5f8]">Silver Jubilee</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono-eyebrow text-[11px] text-[#8bf3e6]">Trade &amp; Events</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9aa2ad]">
              <li><Link to="/past-events" className="hover:text-[#f3f5f8]">Past Events</Link></li>
              <li><Link to="/budget-event" className="hover:text-[#f3f5f8]">Budget Events</Link></li>
              <li><Link to="/our-news" className="hover:text-[#f3f5f8]">News</Link></li>
              <li><Link to="/export-inqury" className="hover:text-[#f3f5f8]">Export Enquiries</Link></li>
              <li><Link to="/import-inqury" className="hover:text-[#f3f5f8]">Import Enquiries</Link></li>
              <li><Link to="/business-opportunity" className="hover:text-[#f3f5f8]">Opportunities</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono-eyebrow text-[11px] text-[#8bf3e6]">Mumbai HQ</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#9aa2ad]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#46b7ff]" />
                <span className="leading-relaxed">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#46b7ff]" />
                <div className="flex flex-col gap-0.5">
                  {CONTACT_INFO.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-[#f3f5f8]">
                      {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#46b7ff]" />
                <div className="flex flex-col gap-0.5">
                  {CONTACT_INFO.emails.map((e) => (
                    <a key={e} href={`mailto:${e}`} className="break-all hover:text-[#f3f5f8]">
                      {e}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#5b636e] sm:flex-row">
          <p>© 2026 {CONTACT_INFO.organization} (TACCI). All Rights Reserved.</p>
          <a
            href="#top"
            className="btn-press inline-flex h-8 items-center gap-1.5 rounded-full border border-white/12 bg-[#101318] px-3.5 text-[#f3f5f8] hover:border-[#46b7ff]/50"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
