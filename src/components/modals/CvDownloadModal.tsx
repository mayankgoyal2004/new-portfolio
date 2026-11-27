import React from 'react';
import { X, FileText, Download, CheckCircle, ExternalLink } from 'lucide-react';

interface CvDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvDownloadModal: React.FC<CvDownloadModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <FileText size={22} style={{ color: '#6E0718' }} />
            <h3 className="modal-title">Download Official Academic Documents</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            Select the required document format for Prof. (Dr.) Manoj Kumar, Vice-Chancellor of DAV University, Jalandhar.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Detailed CV */}
            <div
              style={{
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                background: '#FAF8F5',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#4A0712' }}>
                    Complete Curriculum Vitae (Detailed Dossier)
                  </h4>
                  <span className="badge-burgundy">Comprehensive</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#6B7280', lineHeight: '1.45' }}>
                  Contains complete 151 publications, 9 Ph.D. supervisions, 19 M.Tech. theses, 4 patents, 9 books, 26+ awards, and institutional MoUs.
                </p>
                <div style={{ fontSize: '0.72rem', color: '#9CA3AF', fontFamily: 'var(--font-mono)', marginTop: '0.35rem' }}>
                  Format: PDF • Size: ~1.4 MB
                </div>
              </div>

              <a
                href="/documents/Prof_Manoj_Kumar_Curriculum_Vitae.pdf"
                download="Prof_Dr_Manoj_Kumar_Curriculum_Vitae.pdf"
                className="btn-hero-primary"
                style={{ flexShrink: 0, padding: '0.65rem 1.25rem' }}
              >
                <Download size={14} />
                <span>Download CV</span>
              </a>
            </div>

            {/* Brief Profile */}
            <div
              style={{
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                background: '#FFFFFF',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#4A0712' }}>
                    Executive Brief Profile (Summary)
                  </h4>
                  <span className="badge-gold">Executive Summary</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#6B7280', lineHeight: '1.45' }}>
                  Condensed summary highlighting education, appointments, CMI UK leadership credentials, key metrics, and biographical notes.
                </p>
                <div style={{ fontSize: '0.72rem', color: '#9CA3AF', fontFamily: 'var(--font-mono)', marginTop: '0.35rem' }}>
                  Format: PDF • Size: ~121 KB
                </div>
              </div>

              <a
                href="/documents/Prof_Manoj_Kumar_Brief_Profile.pdf"
                download="Prof_Dr_Manoj_Kumar_Brief_Profile.pdf"
                className="btn-hero-secondary"
                style={{ flexShrink: 0, padding: '0.65rem 1.25rem', color: '#4A0712', borderColor: '#4A0712' }}
              >
                <Download size={14} />
                <span>Download Profile</span>
              </a>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>
              Authenticated by the Secretariat of the Vice-Chancellor, DAV University
            </span>
            <button
              type="button"
              onClick={onClose}
              style={{ fontSize: '0.825rem', color: '#6E0718', fontWeight: 600 }}
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
