import React from 'react';
import {
  Home,
  User,
  GraduationCap,
  FileText,
  Lightbulb,
  Users,
  Trophy,
  Network,
  Image as ImageIcon,
  Mail,
  Download
} from 'lucide-react';
import { executiveProfile } from '../../data/profileData';

interface SidebarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCvModal: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onNavigate,
  onOpenCvModal,
  mobileOpen,
  onCloseMobile,
}) => {
  // Navigation items matching the reference screenshot exactly
  const navItems = [
    { id: 'about', label: 'Home', icon: Home },
    { id: 'executive-profile', label: 'About Me', icon: User },
    { id: 'positions', label: 'Academic Journey', icon: GraduationCap },
    { id: 'research', label: 'Research & Publications', icon: FileText },
    { id: 'patents', label: 'Patents & Innovations', icon: Lightbulb },
    { id: 'supervision', label: 'PhD Supervision', icon: Users },
    { id: 'awards', label: 'Awards & Recognition', icon: Trophy },
    { id: 'leadership', label: 'Leadership', icon: Network },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const handleLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      {/* Top University Brand Emblem */}
      <div className="sidebar-brand-header">
        <div className="sidebar-brand-crest">
          {/* Detailed Golden DAV Crest SVG */}
          <svg width="44" height="44" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="46" stroke="#D4AF37" strokeWidth="2.5" strokeDasharray="3 2" />
            <circle cx="50" cy="50" r="41" stroke="#D4AF37" strokeWidth="1.5" />
            {/* Sunburst Rays */}
            <path d="M50 12 L50 20 M50 80 L50 88 M12 50 L20 50 M80 50 L88 50 M23 23 L29 29 M71 71 L77 77 M23 77 L29 71 M71 29 L77 23" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
            {/* Torch / Flame & Book Emblem */}
            <path d="M50 25 C45 32 46 38 50 42 C54 38 55 32 50 25 Z" fill="#D4AF37" />
            <path d="M30 65 Q50 56 70 65 L70 50 Q50 42 30 50 Z" fill="#D4AF37" fillOpacity="0.85" />
            <line x1="50" y1="46" x2="50" y2="62" stroke="#0B132B" strokeWidth="2" />
            {/* Laurel Wreath */}
            <path d="M25 60 C22 46 30 36 38 34" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
            <path d="M75 60 C78 46 70 36 62 34" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-title">DAV</span>
          <span className="sidebar-brand-subtitle">University Jalandhar</span>
        </div>
      </div>

      {/* Navigation Menu List */}
      <nav className="sidebar-nav" aria-label="Academic dossier navigation">
        <ul className="sidebar-nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            // Match active section accurately
            const isActive =
              (item.id === 'about' && (activeSection === 'about' || !activeSection)) ||
              activeSection === item.id ||
              (item.id === 'research' && (activeSection === 'books' || activeSection === 'publications-archive')) ||
              (item.id === 'executive-profile' && activeSection === 'executive-profile');

            return (
              <li key={item.id} className="sidebar-nav-item">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(item.id, e)}
                  className={`sidebar-nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon className="sidebar-nav-icon" size={18} />
                  <span className="sidebar-nav-label">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Area: Quote + Building Line Silhouette + Socials */}
      <div className="sidebar-bottom-block">
        {/* Quote Block */}
        <div className="sidebar-quote-box">
          <p className="sidebar-quote-text">
            &ldquo;Driving innovation, research and holistic education for a stronger, value-based society.&rdquo;
          </p>
        </div>

        {/* University Building Architectural Watermark Illustration */}
        <div className="sidebar-building-watermark" aria-hidden="true">
          <svg viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="sidebar-building-svg">
            {/* Neoclassical campus columns & dome silhouette */}
            <path d="M5 55 L235 55" stroke="rgba(212, 175, 55, 0.35)" strokeWidth="1.5" />
            <path d="M15 55 L15 35 L225 35 L225 55" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1" />
            {/* Central Pediment & Dome */}
            <path d="M95 35 L120 18 L145 35 Z" stroke="rgba(212, 175, 55, 0.4)" strokeWidth="1.2" fill="none" />
            <path d="M108 18 Q120 5 132 18 Z" stroke="rgba(212, 175, 55, 0.5)" strokeWidth="1.2" fill="none" />
            {/* Pillars */}
            <line x1="30" y1="35" x2="30" y2="55" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <line x1="45" y1="35" x2="45" y2="55" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <line x1="60" y1="35" x2="60" y2="55" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <line x1="75" y1="35" x2="75" y2="55" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <line x1="105" y1="35" x2="105" y2="55" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" />
            <line x1="120" y1="35" x2="120" y2="55" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" />
            <line x1="135" y1="35" x2="135" y2="55" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" />
            <line x1="165" y1="35" x2="165" y2="55" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <line x1="180" y1="35" x2="180" y2="55" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <line x1="195" y1="35" x2="195" y2="55" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <line x1="210" y1="35" x2="210" y2="55" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
          </svg>
        </div>

        {/* 4 Circular Social Icon Buttons */}
        <div className="sidebar-social-strip">
          {/* LinkedIn 'in' */}
          <a
            href={executiveProfile.contact.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-social-round-btn"
            title="LinkedIn Profile"
            aria-label="LinkedIn"
          >
            <span>in</span>
          </a>

          {/* YouTube '▶' */}
          <a
            href="https://www.youtube.com/@davuniversityjalandhar"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-social-round-btn"
            title="YouTube Channel"
            aria-label="YouTube"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </a>

          {/* Email '✉' */}
          <a
            href={`mailto:${executiveProfile.contact.email}`}
            className="sidebar-social-round-btn"
            title={`Email: ${executiveProfile.contact.email}`}
            aria-label="Email"
          >
            <Mail size={13} />
          </a>

          {/* Website / Globe '🌐' */}
          <a
            href={executiveProfile.contact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-social-round-btn"
            title="DAV University Portal"
            aria-label="Website"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </a>
        </div>
      </div>
    </aside>
  );
};
