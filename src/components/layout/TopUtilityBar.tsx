import React from 'react';
import { Search, Mail, Download, MapPin } from 'lucide-react';
import { executiveProfile } from '../../data/profileData';

interface TopUtilityBarProps {
  onOpenSearch: () => void;
  onOpenCvModal: () => void;
}

export const TopUtilityBar: React.FC<TopUtilityBarProps> = ({
  onOpenSearch,
  onOpenCvModal,
}) => {
  return (
    <div className="top-utility-bar">
      <div className="top-utility-left">
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#DEBA6D' }}>
          <MapPin size={13} />
          <strong>DAV University, Jalandhar</strong>
        </span>
        <span style={{ opacity: 0.3 }}>|</span>
        <span style={{ color: 'rgba(255, 255, 255, 0.75)' }}>
          State University established under Punjab Act No. 10 of 2013
        </span>
      </div>

      <div className="top-utility-right">
        <button
          type="button"
          onClick={onOpenSearch}
          className="utility-search-trigger"
          title="Search dossier (Ctrl+K)"
        >
          <Search size={13} />
          <span>Search Dossier</span>
          <span className="utility-kbd">⌘K</span>
        </button>

        <a
          href={`mailto:${executiveProfile.contact.officialEmail}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '0.75rem',
          }}
        >
          <Mail size={13} style={{ color: '#DEBA6D' }} />
          <span>vc@davuniversity.org</span>
        </a>

        <button
          type="button"
          onClick={onOpenCvModal}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: '#DEBA6D',
            fontSize: '0.75rem',
            fontWeight: 600,
          }}
        >
          <Download size={13} />
          <span>CV Download</span>
        </button>
      </div>
    </div>
  );
};
