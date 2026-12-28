import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CONTACT_INFO } from '../data/tacciData';

interface TradeAndContactPagesProps {
  mode: 'export' | 'import' | 'opportunity' | 'suggestions' | 'complaints' | 'contact';
}

const META = {
  export: {
    eyebrow: 'Trade Desk · Export',
    title: 'Export',
    highlight: 'enquiries.',
    desc: 'Connect with verified overseas buyers, embassies, and trade representatives across our 70+ partner countries.',
    fieldLabel: 'Products / HS Codes for Export *',
    placeholder: 'Describe the products, volumes, and target countries...',
  },
  import: {
    eyebrow: 'Trade Desk · Import',
    title: 'Import',
    highlight: 'enquiries.',
    desc: 'Source reliable international suppliers, manufacturers, and technology partners through TACCI’s diplomatic network.',
    fieldLabel: 'Products / Specifications to Import *',
    placeholder: 'Describe the materials, quantities, and preferred origins...',
  },
  opportunity: {
    eyebrow: 'Global Alliances',
    title: 'Business',
    highlight: 'opportunities.',
    desc: 'Explore joint ventures, technology transfers, distribution partnerships, and bilateral investment proposals.',
    fieldLabel: 'Proposal / Collaboration Scope *',
    placeholder: 'Share details of your joint venture or investment opportunity...',
  },
  suggestions: {
    eyebrow: 'Member Voice',
    title: 'Share your',
    highlight: 'suggestions.',
    desc: 'Help us strengthen chamber initiatives, trade delegations, policy advocacy, and member services.',
    fieldLabel: 'Your Suggestion *',
    placeholder: 'Write your recommendation for TACCI...',
  },
  complaints: {
    eyebrow: 'Fair Trade Review',
    title: 'Submit a',
    highlight: 'complaint.',
    desc: 'In line with our founding charter for fair business practices, share trade grievances confidentially with our secretariat.',
    fieldLabel: 'Details of the Matter *',
    placeholder: 'Outline the issue, timeline, and parties involved...',
  },
  contact: {
    eyebrow: 'Mumbai Headquarters',
    title: 'We love to hear',
    highlight: 'from you.',
    desc: 'Reach out to the Trans Asian Chamber of Commerce & Industry secretariat for membership, delegations, press, or trade support.',
    fieldLabel: 'Message *',
    placeholder: 'How can our chamber assist you?',
  },
};

export const TradeAndContactPages: React.FC<TradeAndContactPagesProps> = ({ mode }) => {
  const m = META[mode];
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', details: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#07080a] text-[#f3f5f8]">
      <PageHero eyebrow={m.eyebrow} title={m.title} highlight={m.highlight} description={m.desc} />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form Card */}
          <div className="lg:col-span-7">
            <div className="glow-ring rounded-2xl border border-white/[0.09] bg-[#101318] p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#8bf3e6]" />
                  <h2 className="font-display mt-4 text-2xl font-bold text-[#f3f5f8]">
                    Request received, {form.name || 'Partner'}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#9aa2ad]">
                    Thank you for contacting TACCI. Our secretariat will respond to{' '}
                    <span className="text-[#f3f5f8]">{form.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', company: '', details: '' });
                    }}
                    className="btn-press mt-6 h-10 cursor-pointer rounded-full border border-white/14 px-5 text-sm font-medium text-[#f3f5f8] hover:border-[#46b7ff]/50"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9aa2ad]">
                        Full Name *
                      </span>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-[#07080a] px-3.5 text-sm text-[#f3f5f8] placeholder:text-[#5b636e] focus:border-[#46b7ff] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9aa2ad]">
                        Email Address *
                      </span>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com"
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-[#07080a] px-3.5 text-sm text-[#f3f5f8] placeholder:text-[#5b636e] focus:border-[#46b7ff] focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9aa2ad]">
                        Phone / WhatsApp
                      </span>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-[#07080a] px-3.5 text-sm text-[#f3f5f8] placeholder:text-[#5b636e] focus:border-[#46b7ff] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9aa2ad]">
                        Organization
                      </span>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company or institution"
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-[#07080a] px-3.5 text-sm text-[#f3f5f8] placeholder:text-[#5b636e] focus:border-[#46b7ff] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#9aa2ad]">
                      {m.fieldLabel}
                    </span>
                    <textarea
                      required
                      rows={5}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      placeholder={m.placeholder}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#07080a] p-3.5 text-sm text-[#f3f5f8] placeholder:text-[#5b636e] focus:border-[#46b7ff] focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="btn-press inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f3f5f8] text-sm font-semibold text-[#07080a] hover:bg-[#8bf3e6]"
                  >
                    Submit to Secretariat
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Contact Card */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#101318] p-6">
              <span className="font-mono-eyebrow text-[10px] font-bold text-[#8bf3e6]">
                How to Find Us
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#f3f5f8]">
                Mumbai Secretariat
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-[#9aa2ad]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#46b7ff]" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#46b7ff]" />
                  <div className="flex flex-col gap-1">
                    {CONTACT_INFO.phones.map((p) => (
                      <a key={p} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-[#f3f5f8]">
                        {p}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#46b7ff]" />
                  <div className="flex flex-col gap-1">
                    {CONTACT_INFO.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="break-all hover:text-[#f3f5f8]">
                        {e}
                      </a>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101318]">
              <img
                src="/assets/images/hero/banner3.jpg"
                alt="TACCI Headquarters Event"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
