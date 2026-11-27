import React from 'react';
import { Menu, X, Search } from 'lucide-react';
import { executiveProfile } from '../../data/profileData';

interface MobileHeaderProps {
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onOpenSearch: () => void;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  mobileOpen,
  onToggleMobile,
  onOpenSearch,
}) => {
  return (
    <header className="mobile-header">
      <div className="mobile-header-title">
        <img
          src="/images/prof_manoj_kumar.jpg"
          alt={executiveProfile.fullName}
          className="mobile-header-avatar"
        />
        <div>
          <div className="mobile-header-name">{executiveProfile.fullName}</div>
          <div className="mobile-header-role">Vice-Chancellor, DAV University</div>
        </div>
      </div>

      <div className="mobile-header-actions">
        <button
          type="button"
          onClick={onOpenSearch}
          className="mobile-search-btn"
          aria-label="Search dossier"
        >
          <Search size={18} />
        </button>

        <button
          type="button"
          onClick={onToggleMobile}
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
};
