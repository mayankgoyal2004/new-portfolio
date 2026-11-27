import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { MobileHeader } from './components/layout/MobileHeader';
import { TopNavbar } from './components/layout/TopNavbar';
import { TopHeroBanner } from './components/layout/TopHeroBanner';
import { Footer } from './components/layout/Footer';

import { ExecutiveProfileSection } from './components/sections/ExecutiveProfileSection';
import { ResearchVisionBanner } from './components/sections/ResearchVisionBanner';
import { PositionsSection } from './components/sections/PositionsSection';
import { EducationSection } from './components/sections/EducationSection';
import { ResearchSection } from './components/sections/ResearchSection';
import { PhdSupervisionSection } from './components/sections/PhdSupervisionSection';
import { BooksSection } from './components/sections/BooksSection';
import { PatentsSection } from './components/sections/PatentsSection';
import { AwardsSection } from './components/sections/AwardsSection';
import { AffiliationsSection } from './components/sections/AffiliationsSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { GallerySection } from './components/sections/GallerySection';
import { ContactSection } from './components/sections/ContactSection';

import { CvDownloadModal } from './components/modals/CvDownloadModal';
import { SearchModal } from './components/modals/SearchModal';
import { ImageLightboxModal } from './components/modals/ImageLightboxModal';

const sectionIds = [
  'about',
  'executive-profile',
  'positions',
  'education',
  'research',
  'supervision',
  'books',
  'awards',
  'patents',
  'affiliations',
  'leadership',
  'gallery',
  'contact',
];

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);
  const [lightboxItem, setLightboxItem] = useState<any>(null);

  // Sync with URL hash on initial mount
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && sectionIds.includes(hash)) {
      setActiveSection(hash);
      const target = document.getElementById(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, []);

  // Scroll-spy observer
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  return (
    <div className="app-container">
      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Fixed Left Sidebar - Modern Midnight Navy & Gold */}
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCvModal={() => setIsCvModalOpen(true)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {/* Main Content Area */}
      <div className="main-wrapper">
        {/* Mobile Header (sticky on smaller viewports) */}
        <MobileHeader
          mobileOpen={mobileOpen}
          onToggleMobile={() => setMobileOpen(!mobileOpen)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Floating Top Navigation Bar */}
        <TopNavbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenCvModal={() => setIsCvModalOpen(true)}
        />

        {/* Hero Section & Overlapping Stat Strip */}
        <TopHeroBanner onNavigate={handleNavigate} />

        {/* Dossier Content Container */}
        <main className="content-container">
          {/* Executive Profile Section (About Me Card) */}
          <ExecutiveProfileSection onNavigate={handleNavigate} />

          {/* Research & Academic Vision Banner + Key Highlights */}
          <ResearchVisionBanner onNavigate={handleNavigate} />

          {/* Academic Positions & Journey */}
          <PositionsSection />

          {/* Education & Qualifications */}
          <EducationSection />

          {/* Research & Publications (with 151 items archive) */}
          <ResearchSection />

          {/* Ph.D. Supervision */}
          <PhdSupervisionSection />

          {/* Books & Book Chapters */}
          <BooksSection />

          {/* Awards & Recognition */}
          <AwardsSection />

          {/* Patents & Innovations */}
          <PatentsSection />

          {/* Professional Affiliations */}
          <AffiliationsSection />

          {/* Leadership & Initiatives */}
          <LeadershipSection />

          {/* Photo Gallery */}
          <GallerySection onOpenLightbox={(item) => setLightboxItem(item)} />

          {/* Contact & Meet Me */}
          <ContactSection onOpenCvModal={() => setIsCvModalOpen(true)} />
        </main>

        {/* Academic Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>

      {/* Modals & Overlays */}
      <CvDownloadModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <ImageLightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
};

export default App;
