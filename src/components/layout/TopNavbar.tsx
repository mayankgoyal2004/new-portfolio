import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Download } from 'lucide-react';

interface TopNavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
  onOpenCvModal: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenCvModal,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const moreItems = [
    { id: 'positions', label: 'Academic Journey' },
    { id: 'patents', label: 'Patents & Innovations' },
    { id: 'supervision', label: 'PhD Supervision' },
    { id: 'books', label: 'Books & Chapters' },
    { id: 'awards', label: 'Awards & Recognition' },
    { id: 'leadership', label: 'Leadership & Initiatives' },
    { id: 'gallery', label: 'Photo Gallery' },
    { id: 'contact', label: 'Contact & Meet Me' },
  ];

  const handleItemClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(id);
    setDropdownOpen(false);
  };

  return (
    <header className="top-floating-nav-container">
      <nav className="top-floating-navbar" aria-label="Main Navigation">
        {/* Home */}
        <button
          type="button"
          onClick={(e) => handleItemClick('about', e)}
          className={`top-nav-item ${activeSection === 'about' || !activeSection ? 'active' : ''}`}
        >
          <span>Home</span>
          {(activeSection === 'about' || !activeSection) && <span className="top-nav-indicator" />}
        </button>

        {/* About Me */}
        <button
          type="button"
          onClick={(e) => handleItemClick('executive-profile', e)}
          className={`top-nav-item ${activeSection === 'executive-profile' ? 'active' : ''}`}
        >
          <span>About Me</span>
          {activeSection === 'executive-profile' && <span className="top-nav-indicator" />}
        </button>

        {/* Research */}
        <button
          type="button"
          onClick={(e) => handleItemClick('research', e)}
          className={`top-nav-item ${activeSection === 'research' ? 'active' : ''}`}
        >
          <span>Research</span>
          {activeSection === 'research' && <span className="top-nav-indicator" />}
        </button>

        {/* Publications */}
        <button
          type="button"
          onClick={(e) => handleItemClick('publications-archive', e)}
          className={`top-nav-item ${activeSection === 'publications-archive' ? 'active' : ''}`}
        >
          <span>Publications</span>
          {activeSection === 'publications-archive' && <span className="top-nav-indicator" />}
        </button>

        {/* More Dropdown */}
        <div className="top-nav-dropdown-wrapper" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`top-nav-item dropdown-btn ${dropdownOpen ? 'open' : ''}`}
            aria-expanded={dropdownOpen}
          >
            <span>More</span>
            <ChevronDown size={14} className={`dropdown-chevron ${dropdownOpen ? 'rotate' : ''}`} />
          </button>

          {dropdownOpen && (
            <div className="top-nav-dropdown-menu">
              {moreItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => handleItemClick(item.id, e)}
                  className={`top-dropdown-item ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Right Quick Action: Search & Download CV */}
      <div className="top-floating-actions">
        <button
          type="button"
          onClick={onOpenSearch}
          className="top-action-btn search-btn"
          title="Search Dossier (Ctrl+K)"
          aria-label="Search dossier"
        >
          <Search size={15} />
          <span className="search-text">Search</span>
          <kbd className="search-kbd">⌘K</kbd>
        </button>

        <button
          type="button"
          onClick={onOpenCvModal}
          className="top-action-btn cv-btn"
          title="Download Curriculum Vitae"
        >
          <Download size={14} />
          <span>Download CV</span>
        </button>
      </div>
    </header>
  );
};
