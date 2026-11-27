import React from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle,
  ChevronRight,
  Home,
  Award,
  Globe2,
  Shield,
  Building2
} from 'lucide-react';
import { careerPositions } from '../../data/positionsData';

export const PositionsSection: React.FC = () => {
  const currentPositions = careerPositions.filter((p) => p.isCurrent);
  const previousPositions = careerPositions.filter((p) => !p.isCurrent);

  return (
    <section id="positions" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Appointments</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Academic Positions</span>
        </div>
      </div>

      <h2 className="section-title">Academic & Institutional Positions</h2>
      <p className="section-subtitle">
        Distinguished record of executive university administration, strategic higher-ed governance,
        and international scholarly appointments spanning over 35 years.
      </p>
      <div className="section-divider"></div>

      {/* Current Appointments Banner */}
      <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="badge-burgundy">Active Appointments</span>
          <span style={{ fontSize: '0.85rem', color: '#6B7280', fontWeight: 500 }}>
            Concurrent Leadership, Advisory & Honorary Roles
          </span>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#B58A3A', fontWeight: 600 }}>
          4 Active Leadership Positions
        </span>
      </div>

      {/* Current Positions Grid */}
      <div className="positions-grid-current">
        {currentPositions.map((pos) => (
          <div key={pos.id} className="position-card-current">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: 'var(--color-burgundy-50)',
                    color: 'var(--color-burgundy-800)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '1px solid var(--color-burgundy-100)',
                  }}
                >
                  <Briefcase size={18} />
                </div>
                <div>
                  <h3 className="position-role-title">{pos.role}</h3>
                  <div className="position-institution">{pos.institution}</div>
                </div>
              </div>
              <span className="badge-gold" style={{ flexShrink: 0 }}>Current</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', margin: '0.75rem 0' }}>
              <span className="position-period-badge">
                <Calendar size={12} />
                {pos.period}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: '#6B7280' }}>
                <MapPin size={12} style={{ color: '#B58A3A' }} />
                {pos.location}
              </span>
            </div>

            <p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: '1.6', marginBottom: '0.85rem' }}>
              {pos.description}
            </p>

            {pos.keyHighlights && pos.keyHighlights.length > 0 && (
              <div style={{ background: '#FAF8F5', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid #EFEAE2' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#4A0712', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                  Key Leadership Outcomes:
                </div>
                <ul className="position-highlights-list" style={{ marginTop: 0 }}>
                  {pos.keyHighlights.map((hl, idx) => (
                    <li key={idx} className="position-highlight-item">
                      <span className="position-highlight-dot"></span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Previous Positions Vertical Timeline */}
      <div style={{ marginTop: '3.5rem', marginBottom: '1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="badge-outline">Career Milestones</span>
          <span style={{ fontSize: '0.85rem', color: '#6B7280', fontWeight: 500 }}>
            Chronological Evolution of Academic Leadership
          </span>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#6B7280', fontFamily: 'var(--font-mono)' }}>
          1990 – 2022
        </span>
      </div>

      <div className="timeline-container">
        {previousPositions.map((item) => (
          <div key={item.id} className="timeline-item">
            <div className="timeline-node"></div>
            <div className="timeline-period">{item.period}</div>
            <h4 className="timeline-title">{item.role}</h4>
            <div className="timeline-organization">
              {item.institution} {item.location ? `• ${item.location}` : ''}
            </div>
            <p className="timeline-description">{item.description}</p>

            {item.keyHighlights && item.keyHighlights.length > 0 && (
              <div style={{ marginTop: '0.65rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {item.keyHighlights.map((hl, hIdx) => (
                  <div key={hIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.825rem', color: '#4B5563', lineHeight: '1.5' }}>
                    <ChevronRight size={14} style={{ color: '#B58A3A', marginTop: '3px', flexShrink: 0 }} />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
