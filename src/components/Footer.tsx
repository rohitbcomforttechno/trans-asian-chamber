import React from 'react';
import { MapPin, Phone, Mail, ArrowUpRight, ArrowUp } from 'lucide-react';
import { CONTACT_INFO } from '../data/tacciData';

interface FooterProps {
  onOpenInquiry: (defaultTab: 'membership' | 'trade') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInquiry }) => {
  return (
    <footer id="contact" className="bg-[#000000] text-[#F5F5F7]">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/images/logo/transLogo.png"
                alt="TACCI Logo"
                className="h-10 w-auto object-contain"
              />
              <div>
                <div className="text-base font-semibold tracking-tight text-white">
                  Trans Asian Chamber
                </div>
                <div className="text-xs text-[#A1A1AA]">of Commerce &amp; Industry</div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Building trusted international partnerships, fair trade, and diplomatic friendship
              across 70+ countries since 1999.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {CONTACT_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-white/15 px-3 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-white hover:text-white"
                >
                  {s.name}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#commandments" className="hover:text-white">Charter</a></li>
              <li><a href="#vips" className="hover:text-white">Dignitaries</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#certifications" className="hover:text-white">Awards</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Trade Desk</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
              {['Export Enquiries', 'Import Enquiries', 'Joint Ventures', 'Membership'].map(
                (label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(label === 'Membership' ? 'membership' : 'trade')}
                      className="cursor-pointer hover:text-white"
                    >
                      {label}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Mumbai Headquarters
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D1D5DB]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C451]" />
                <span className="leading-relaxed">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C451]" />
                <div className="flex flex-col gap-0.5">
                  {CONTACT_INFO.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-white">
                      {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C451]" />
                <div className="flex flex-col gap-0.5">
                  {CONTACT_INFO.emails.map((e) => (
                    <a key={e} href={`mailto:${e}`} className="break-all hover:text-white">
                      {e}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#A1A1AA] sm:flex-row">
          <p>© 2026 {CONTACT_INFO.organization} (TACCI). All Rights Reserved.</p>
          <a
            href="#top"
            className="apple-press inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 px-3.5 text-white hover:bg-white hover:text-black"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
