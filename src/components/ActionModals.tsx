import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface LightboxModalProps {
  image: { src: string; title: string; caption: string } | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ image, onClose }) => {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060B0B]/92 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded border border-[#F4F3EE]/16 bg-[#122020] shadow-2xl"
          >
            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0B1414]/80 text-[#F4F3EE] transition-colors hover:bg-[#C9A227] hover:text-[#0B1414]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex max-h-[72vh] items-center justify-center bg-[#0B1414]">
              <img
                src={image.src}
                alt={image.caption}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="border-t border-[#F4F3EE]/12 p-5">
              <h3 className="font-display text-xl font-medium text-[#F4F3EE]">{image.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#A6B5B4]">{image.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="TACCI Official Film"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060B0B]/94 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded border border-[#C9A227]/30 bg-[#0B1414] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#F4F3EE]/12 px-5 py-3">
              <div>
                <div className="font-mono-label text-[10px] text-[#DFBA4B]">Official Film</div>
                <div className="font-display text-lg text-[#F4F3EE]">
                  Trans Asian Chamber of Commerce &amp; Industry
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F4F3EE]/18 text-[#F4F3EE] hover:border-[#C9A227] hover:text-[#DFBA4B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <video
              src="/assets/videos/video1.mp4"
              controls
              autoPlay
              playsInline
              poster="/assets/images/hero/banner.jpg"
              className="aspect-video w-full bg-black"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface InquiryModalProps {
  open: boolean;
  defaultTab: 'membership' | 'trade';
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ open, defaultTab, onClose }) => {
  const [tab, setTab] = useState<'membership' | 'trade'>(defaultTab);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', country: '', message: '' });

  useEffect(() => {
    setTab(defaultTab);
    setSubmitted(false);
  }, [defaultTab, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="TACCI Membership and Trade Enquiry"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060B0B]/88 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded border border-[#F4F3EE]/16 bg-[#122020] text-[#F4F3EE] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#F4F3EE]/12 px-6 py-4">
              <div>
                <div className="font-mono-label text-[10px] text-[#DFBA4B]">
                  Connect with Mumbai HQ
                </div>
                <h3 className="font-display text-2xl font-medium">
                  {tab === 'membership' ? 'Become a TACCI Member' : 'International Trade Enquiry'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F4F3EE]/18 text-[#F4F3EE] hover:border-[#C9A227]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex border-b border-[#F4F3EE]/12 px-6 pt-3">
              {(['membership', 'trade'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTab(t);
                    setSubmitted(false);
                  }}
                  className={`cursor-pointer border-b-2 px-4 pb-3 text-sm font-medium transition-colors ${
                    tab === t
                      ? 'border-[#C9A227] text-[#DFBA4B]'
                      : 'border-transparent text-[#A6B5B4] hover:text-[#F4F3EE]'
                  }`}
                >
                  {t === 'membership' ? 'Membership' : 'Export / Import Enquiry'}
                </button>
              ))}
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#2ECC71]" />
                  <h4 className="font-display mt-4 text-2xl text-[#F4F3EE]">
                    Thank you, {form.name || 'Partner'}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6B5B4]">
                    Your {tab === 'membership' ? 'membership' : 'trade'} request has been recorded.
                    Our secretariat will reach out at{' '}
                    <span className="text-[#F4F3EE]">{form.email}</span> or you may contact{' '}
                    <a
                      href="mailto:info@transasianchamber.org"
                      className="text-[#DFBA4B] underline"
                    >
                      info@transasianchamber.org
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 h-11 cursor-pointer rounded-sm bg-[#C9A227] px-6 text-sm font-semibold text-[#0B1414] hover:bg-[#DFBA4B]"
                  >
                    Return to Website
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-medium text-[#C7D1D0]">Full Name *</span>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#F4F3EE]/18 bg-[#0B1414] px-3 text-sm text-[#F4F3EE] placeholder:text-[#6B7E7D] focus:border-[#C9A227] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-[#C7D1D0]">Work Email *</span>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com"
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#F4F3EE]/18 bg-[#0B1414] px-3 text-sm text-[#F4F3EE] placeholder:text-[#6B7E7D] focus:border-[#C9A227] focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-medium text-[#C7D1D0]">Organization</span>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company or institution"
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#F4F3EE]/18 bg-[#0B1414] px-3 text-sm text-[#F4F3EE] placeholder:text-[#6B7E7D] focus:border-[#C9A227] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-[#C7D1D0]">Country</span>
                      <input
                        type="text"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        placeholder="e.g. India, Oman, Portugal"
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#F4F3EE]/18 bg-[#0B1414] px-3 text-sm text-[#F4F3EE] placeholder:text-[#6B7E7D] focus:border-[#C9A227] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-[#C7D1D0]">
                      {tab === 'membership'
                        ? 'Areas of Interest'
                        : 'Product / Trade Requirement *'}
                    </span>
                    <textarea
                      required={tab === 'trade'}
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={
                        tab === 'membership'
                          ? 'Share your industry and international goals...'
                          : 'Describe export/import goods, target countries, or joint venture scope...'
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#F4F3EE]/18 bg-[#0B1414] p-3 text-sm text-[#F4F3EE] placeholder:text-[#6B7E7D] focus:border-[#C9A227] focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#C9A227] text-sm font-semibold text-[#0B1414] transition-colors hover:bg-[#DFBA4B]"
                  >
                    {tab === 'membership' ? 'Submit Membership Interest' : 'Send Trade Enquiry'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="TACCI Brochure and 27th Anniversary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060B0B]/88 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded border border-[#C9A227]/30 bg-[#122020] text-[#F4F3EE] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close brochure modal"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#0B1414]/80 text-[#F4F3EE] hover:bg-[#C9A227] hover:text-[#0B1414]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src="/assets/images/pdf/27_anniversary.jpeg"
              alt="TACCI 27th Anniversary Brochure Preview"
              className="max-h-[60vh] w-full bg-[#0B1414] object-contain"
            />
            <div className="flex items-center justify-between gap-4 border-t border-[#F4F3EE]/12 p-5">
              <div>
                <div className="font-mono-label text-[10px] text-[#DFBA4B]">Chamber Overview</div>
                <div className="font-display text-lg">27th Anniversary Edition</div>
              </div>
              <a
                href="/assets/images/pdf/27_anniversary.jpeg"
                download="TACCI-27th-Anniversary.jpeg"
                className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#C9A227] px-5 text-sm font-semibold text-[#0B1414] hover:bg-[#DFBA4B]"
              >
                <FileText className="h-4 w-4" />
                Save Copy
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
