import React, { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ScrolltideNavbar } from './components/ScrolltideNavbar';
import { ScrolltideFooter } from './components/ScrolltideFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { GalleryPage } from './pages/GalleryPage';
import { MembershipPages } from './pages/MembershipPages';
import { EventsArchivePages } from './pages/EventsArchivePages';
import { TradeAndContactPages } from './pages/TradeAndContactPages';
import {
  BrochureModal,
  InquiryModal,
  LightboxModal,
  VideoModal,
} from './components/ActionModals';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTab, setInquiryTab] = useState<'membership' | 'trade'>('membership');
  const [videoOpen, setVideoOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    caption: string;
  } | null>(null);

  const handleOpenInquiry = (tab: 'membership' | 'trade') => {
    setInquiryTab(tab);
    setInquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-[#07080a] text-[#f3f5f8]">
          <ScrolltideNavbar onOpenInquiry={handleOpenInquiry} />
          <main>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    onOpenInquiry={handleOpenInquiry}
                    onOpenVideo={() => setVideoOpen(true)}
                    onOpenBrochure={() => setBrochureOpen(true)}
                    onSelectImage={setLightboxImage}
                  />
                }
              />
              <Route
                path="/home"
                element={
                  <HomePage
                    onOpenInquiry={handleOpenInquiry}
                    onOpenVideo={() => setVideoOpen(true)}
                    onOpenBrochure={() => setBrochureOpen(true)}
                    onSelectImage={setLightboxImage}
                  />
                }
              />
              <Route path="/about" element={<AboutPage onSelectImage={setLightboxImage} />} />
              <Route
                path="/leadership-board"
                element={<LeadershipPage onSelectImage={setLightboxImage} />}
              />
              <Route path="/my-gallery" element={<GalleryPage onSelectImage={setLightboxImage} />} />
              <Route
                path="/membership-types"
                element={<MembershipPages mode="types" onOpenInquiry={handleOpenInquiry} />}
              />
              <Route
                path="/membership-benefit"
                element={<MembershipPages mode="benefits" onOpenInquiry={handleOpenInquiry} />}
              />
              <Route
                path="/past-events"
                element={
                  <EventsArchivePages
                    mode="past"
                    onSelectImage={setLightboxImage}
                    onOpenVideo={() => setVideoOpen(true)}
                  />
                }
              />
              <Route
                path="/budget-event"
                element={
                  <EventsArchivePages
                    mode="budget"
                    onSelectImage={setLightboxImage}
                    onOpenVideo={() => setVideoOpen(true)}
                  />
                }
              />
              <Route
                path="/Budget-Event"
                element={
                  <EventsArchivePages
                    mode="budget"
                    onSelectImage={setLightboxImage}
                    onOpenVideo={() => setVideoOpen(true)}
                  />
                }
              />
              <Route
                path="/silver-jubilee"
                element={
                  <EventsArchivePages
                    mode="silver"
                    onSelectImage={setLightboxImage}
                    onOpenVideo={() => setVideoOpen(true)}
                  />
                }
              />
              <Route
                path="/27thanniversary-celebration"
                element={
                  <EventsArchivePages
                    mode="anniversary"
                    onSelectImage={setLightboxImage}
                    onOpenVideo={() => setVideoOpen(true)}
                  />
                }
              />
              <Route
                path="/tacci-action"
                element={
                  <EventsArchivePages
                    mode="action"
                    onSelectImage={setLightboxImage}
                    onOpenVideo={() => setVideoOpen(true)}
                  />
                }
              />
              <Route
                path="/our-news"
                element={
                  <EventsArchivePages
                    mode="news"
                    onSelectImage={setLightboxImage}
                    onOpenVideo={() => setVideoOpen(true)}
                  />
                }
              />
              <Route path="/export-inqury" element={<TradeAndContactPages mode="export" />} />
              <Route path="/import-inqury" element={<TradeAndContactPages mode="import" />} />
              <Route
                path="/business-opportunity"
                element={<TradeAndContactPages mode="opportunity" />}
              />
              <Route path="/suggestions" element={<TradeAndContactPages mode="suggestions" />} />
              <Route path="/complaints" element={<TradeAndContactPages mode="complaints" />} />
              <Route path="/contact" element={<TradeAndContactPages mode="contact" />} />
              <Route
                path="*"
                element={
                  <HomePage
                    onOpenInquiry={handleOpenInquiry}
                    onOpenVideo={() => setVideoOpen(true)}
                    onOpenBrochure={() => setBrochureOpen(true)}
                    onSelectImage={setLightboxImage}
                  />
                }
              />
            </Routes>
          </main>
          <ScrolltideFooter />

          <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
          <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
          <InquiryModal
            open={inquiryOpen}
            defaultTab={inquiryTab}
            onClose={() => setInquiryOpen(false)}
          />
          <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
        </div>
      </HashRouter>
    </MotionConfig>
  );
}

export default App;
