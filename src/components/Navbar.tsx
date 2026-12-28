import React, { useEffect, useState } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight, Globe2 } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: (defaultTab: 'membership' | 'trade') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tradeOpen, setTradeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Charter', href: '#commandments' },
    { label: 'VIPs', href: '#vips' },
    { label: 'Services', href: '#services' },
    { label: 'Awards', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 md:px-8 md:pt-4">
      <div
        className={`mx-auto flex max-w-[1280px] items-center justify-between rounded-full px-4 py-2 transition-all duration-300 md:px-6 ${
          scrolled
            ? 'apple-glass-pill shadow-[0_12px_40px_rgba(0,0,0,0.4)]'
            : 'bg-black/25 backdrop-blur-md border border-white/10'
        }`}
      >
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white"
          aria-label="Trans Asian Chamber of Commerce & Industry Home"
        >
          <img
            src="/assets/images/logo/transLogo.png"
            alt="TACCI Logo"
            className="h-8 w-auto object-contain md:h-9"
          />
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">
            TACCI
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#E5E7EB] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setTradeOpen(true)}
            onMouseLeave={() => setTradeOpen(false)}
          >
            <button
              type="button"
              onClick={() => setTradeOpen((v) => !v)}
              aria-expanded={tradeOpen}
              className="flex cursor-pointer items-center gap-1 text-[13px] font-medium text-[#E5E7EB] transition-colors hover:text-white"
            >
              Trade
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {tradeOpen && (
              <div className="absolute right-0 top-full w-56 pt-3">
                <div className="apple-glass-dark rounded-2xl p-2">
                  {['Export Enquiries', 'Import Enquiries', 'Joint Ventures', 'Technology Transfers'].map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setTradeOpen(false);
                          onOpenInquiry('trade');
                        }}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium text-[#E5E7EB] transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {item}
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
                      </button>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenInquiry('membership')}
            className="apple-press hidden h-9 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-black hover:bg-[#F5C451] sm:inline-flex"
          >
            <Globe2 className="h-3.5 w-3.5" />
            Join Chamber
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/18 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="apple-glass-dark mx-auto mt-2 max-w-[1280px] rounded-3xl p-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center border-b border-white/10 text-base font-medium text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry('trade');
              }}
              className="flex h-11 cursor-pointer items-center justify-between border-b border-white/10 text-left text-base font-medium text-white"
            >
              Export &amp; Import Enquiries
              <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry('membership');
              }}
              className="apple-press mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-black"
            >
              Join Chamber
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
