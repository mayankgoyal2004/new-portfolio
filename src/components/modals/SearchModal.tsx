import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, FileText, Award, Lightbulb, BookOpen, Briefcase, ChevronRight } from 'lucide-react';
import { allPublications } from '../../data/publicationsData';
import { awardsList } from '../../data/awardsData';
import { patentsList } from '../../data/patentsData';
import { booksList } from '../../data/booksData';
import { careerPositions } from '../../data/positionsData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // ESC to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = useMemo(() => {
    if (!searchTerm.trim() || searchTerm.length < 2) return [];
    const q = searchTerm.toLowerCase();

    const results: Array<{
      id: string;
      title: string;
      subtitle: string;
      category: string;
      sectionId: string;
      icon: any;
    }> = [];

    // Search Publications
    allPublications.forEach((pub) => {
      if (pub.rawCitation.toLowerCase().includes(q)) {
        results.push({
          id: pub.id,
          title: pub.rawCitation.replace(/^[0-9]+[\.\)]\s*/, '').slice(0, 100) + '...',
          subtitle: `${pub.category} • Year: ${pub.year || 'N/A'}`,
          category: 'Publication',
          sectionId: 'research',
          icon: FileText,
        });
      }
    });

    // Search Awards
    awardsList.forEach((award) => {
      if (
        award.title.toLowerCase().includes(q) ||
        award.conferringBody.toLowerCase().includes(q) ||
        award.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: award.id,
          title: award.title,
          subtitle: `${award.conferringBody} (${award.year})`,
          category: 'Award',
          sectionId: 'awards',
          icon: Award,
        });
      }
    });

    // Search Patents
    patentsList.forEach((pat) => {
      if (
        pat.title.toLowerCase().includes(q) ||
        pat.patentNumber.toLowerCase().includes(q) ||
        pat.domain.toLowerCase().includes(q)
      ) {
        results.push({
          id: pat.id,
          title: pat.title,
          subtitle: `Patent No: ${pat.patentNumber} • ${pat.domain}`,
          category: 'Patent',
          sectionId: 'patents',
          icon: Lightbulb,
        });
      }
    });

    // Search Books
    booksList.forEach((b) => {
      if (
        b.title.toLowerCase().includes(q) ||
        b.authors.toLowerCase().includes(q) ||
        b.publisher.toLowerCase().includes(q)
      ) {
        results.push({
          id: b.id,
          title: b.title,
          subtitle: `${b.authors} • Publisher: ${b.publisher} (${b.year})`,
          category: 'Book / Chapter',
          sectionId: 'books',
          icon: BookOpen,
        });
      }
    });

    // Search Positions
    careerPositions.forEach((pos) => {
      if (
        pos.role.toLowerCase().includes(q) ||
        pos.institution.toLowerCase().includes(q) ||
        pos.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: pos.id,
          title: `${pos.role} – ${pos.institution}`,
          subtitle: pos.period,
          category: 'Position',
          sectionId: 'positions',
          icon: Briefcase,
        });
      }
    });

    return results.slice(0, 25);
  }, [searchTerm]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-content-card"
        style={{ maxWidth: '750px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Search size={20} style={{ color: '#6E0718' }} />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search across all 151 publications, awards, patents, books, and positions..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: '1rem',
              color: 'var(--color-text-main)',
              background: 'transparent',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close search"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ maxHeight: '60vh', overflowY: 'auto', padding: '1rem 1.5rem' }}>
          {searchTerm.length < 2 ? (
            <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#6B7280', fontSize: '0.875rem' }}>
              Type at least 2 characters to search across the academic dossier (e.g., "soliton", "WDM", "patent", "SEPC", "vice-chancellor").
            </div>
          ) : searchResults.length === 0 ? (
            <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#6B7280', fontSize: '0.875rem' }}>
              No matches found for "{searchTerm}".
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                Found {searchResults.length} matching entries:
              </div>
              {searchResults.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.sectionId);
                      onClose();
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      background: 'var(--color-bg-page)',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                      border: '1px solid var(--color-border-subtle)',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#B58A3A';
                      e.currentTarget.style.background = '#FAF8F5';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-border-subtle)';
                      e.currentTarget.style.background = 'var(--color-bg-page)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '4px',
                          background: 'var(--color-burgundy-50)',
                          color: '#6E0718',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={16} />
                      </div>
                      <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#20242A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#6B7280', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                      <span className="badge-outline" style={{ fontSize: '0.65rem' }}>
                        {item.category}
                      </span>
                      <ChevronRight size={14} style={{ color: '#6E0718' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
