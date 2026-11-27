import React from 'react';
import {
  Users,
  GraduationCap,
  Calendar,
  CheckCircle2,
  Award,
  Home,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { phdScholarsList } from '../../data/phdSupervisionData';

export const PhdSupervisionSection: React.FC = () => {
  return (
    <section id="supervision" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Mentorship</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Ph.D. Supervision</span>
        </div>
      </div>

      <h2 className="section-title">Ph.D. Supervision & Research Scholars</h2>
      <p className="section-subtitle">
        Supervised and guided 10 doctoral research scholars who have been conferred Ph.D. degrees in
        Electronics and Communication Engineering from I.K. Gujral Punjab Technical University (IKGPTU), Jalandhar,
        along with 20 M.Tech. postgraduate theses.
      </p>
      <div className="section-divider"></div>

      {/* Overview Stat Strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          background: '#FFFFFF',
          padding: '1.25rem 1.75rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)',
          marginBottom: '2rem',
          boxShadow: 'var(--shadow-subtle)',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="stat-icon-wrapper" style={{ width: '42px', height: '42px' }}>
            <GraduationCap size={22} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 700, color: '#6E0718', lineHeight: 1 }}>09</div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: 600, textTransform: 'uppercase' }}>Ph.D. Degrees Conferred</div>
          </div>
        </div>

        <div style={{ width: '1px', height: '36px', background: 'var(--color-border)' }}></div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="stat-icon-wrapper" style={{ width: '42px', height: '42px', background: 'var(--color-gold-50)', color: 'var(--color-gold-600)' }}>
            <Award size={22} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 700, color: '#B58A3A', lineHeight: 1 }}>19</div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: 600, textTransform: 'uppercase' }}>M.Tech. Theses Guided</div>
          </div>
        </div>

        <div style={{ width: '1px', height: '36px', background: 'var(--color-border)' }}></div>

        <div style={{ fontSize: '0.85rem', color: '#4B5563', lineHeight: 1.5, flex: 1, minWidth: '240px' }}>
          Doctoral alumni holding senior professorships, deanships, and corporate R&D leadership positions across top Indian and international institutions.
        </div>
      </div>

      {/* Scholars Grid */}
      <div className="phd-grid">
        {phdScholarsList.map((scholar) => (
          <div key={scholar.id} className="phd-card">
            <div className="phd-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--color-burgundy-50)',
                    color: 'var(--color-burgundy-800)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    border: '1px solid var(--color-burgundy-100)',
                    flexShrink: 0,
                  }}
                >
                  {String(scholar.id).padStart(2, '0')}
                </div>
                <h3 className="phd-scholar-name">{scholar.scholarName}</h3>
              </div>
              <span className="phd-year-badge">{scholar.awardDate}</span>
            </div>

            <div className="phd-domain">Domain: <strong>{scholar.domain}</strong></div>

            <div className="phd-thesis-title">"{scholar.thesisTitle}"</div>

            <div style={{ fontSize: '0.78rem', color: '#6B7280' }}>
              Conferring Institution: <strong>{scholar.institution}</strong>
            </div>

            {scholar.impactSummary && (
              <div className="phd-impact">
                <strong>Scholarly Impact:</strong> {scholar.impactSummary}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
