import React from 'react';
import {
  Landmark,
  Globe2,
  Building2,
  CheckCircle2,
  Plane,
  ExternalLink,
  Handshake,
  Home
} from 'lucide-react';
import { executiveProfile } from '../../data/profileData';
import { strategicMoUsList } from '../../data/mousData';

export const LeadershipSection: React.FC = () => {
  const globalVisits = [
    { country: 'United States of America', flag: '🇺🇸', focus: 'University of Memphis School of Public Health, Academic Consortia & Faculty Exchange' },
    { country: 'United Kingdom', flag: '🇬🇧', focus: 'AICTE-UKIERI Study Tour, CMI London Leadership Capacity & British Council Meetings' },
    { country: 'Canada', flag: '🇨🇦', focus: 'International Higher Education summits & Canadian STEM curriculum partnerships' },
    { country: 'France', flag: '🇫🇷', focus: 'European Photonics Conferences & Optical Telecommunications Symposiums' },
    { country: 'Italy', flag: '🇮🇹', focus: 'Academic delegation on high-speed optical fiber communications & laser applications' },
    { country: 'Ireland', flag: '🇮🇪', focus: 'Technology institute collaborations and university incubation models' },
    { country: 'Singapore', flag: '🇸🇬', focus: 'Asia-Pacific Higher Education Leadership & Innovation summits' },
    { country: 'Thailand', flag: '🇹🇭', focus: 'International academic conference presentations and ASEAN faculty exchange' },
    { country: 'United Arab Emirates', flag: '🇦🇪', focus: 'Middle-East Higher Education Summits & International Student Progression' },
    { country: 'Pakistan', flag: '🇵🇰', focus: 'Bilateral academic representation and cross-border scientific dialogue' },
  ];

  const featuredMoUs = strategicMoUsList.slice(0, 9);

  return (
    <section id="leadership" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Stewardship</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Leadership & Initiatives</span>
        </div>
      </div>

      <h2 className="section-title">Leadership & Institutional Initiatives</h2>
      <p className="section-subtitle">
        Holistic university governance driving curriculum modernization, industry-embedded skill tracks,
        outcome-based accreditation (NBA/NAAC), and strategic corporate & international MoUs.
      </p>
      <div className="section-divider"></div>

      {/* 4 Pillars of Leadership */}
      <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="badge-burgundy">Leadership Framework</span>
          <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>Core Pillars of Institutional Transformation</span>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#B58A3A', fontWeight: 600 }}>4 Strategic Pillars</span>
      </div>

      <div className="leadership-pillars-grid">
        {executiveProfile.leadershipPillars.map((pillar, pIdx) => (
          <div key={pIdx} className="pillar-card">
            <h3 className="pillar-title">{pillar.title}</h3>
            <div className="pillar-subtitle">{pillar.subtitle}</div>
            <p className="pillar-desc">{pillar.description}</p>
          </div>
        ))}
      </div>

      {/* Strategic MoUs & Alliances */}
      <div style={{ marginTop: '3.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="badge-outline">Industry-Academia Alliances</span>
          <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>Strategic MoUs & Corporate Technology Centres</span>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#6B7280', fontFamily: 'var(--font-mono)' }}>
          26+ Bilateral Partnerships
        </span>
      </div>

      <div className="mous-grid">
        {featuredMoUs.map((mou) => (
          <div key={mou.id} className="mou-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
              <div className="mou-partner-name">{mou.partnerName}</div>
              {mou.country && (
                <span className="badge-gold" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem', flexShrink: 0 }}>
                  {mou.country}
                </span>
              )}
            </div>
            <p className="mou-scope">{mou.scope}</p>
            {mou.link && (
              <a
                href={mou.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.72rem',
                  color: '#6E0718',
                  fontWeight: 600,
                  marginTop: '0.35rem',
                }}
              >
                <span>View Partnership Memorandum Details</span>
                <ExternalLink size={11} />
              </a>
            )}
          </div>
        ))}
      </div>

      {/* Global Academic Engagement */}
      <div style={{ marginTop: '3.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="badge-gold">Global Academic Footprint</span>
          <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>10 Nations Visited on Academic Delegations</span>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#6B7280' }}>International Delegations</span>
      </div>

      <div className="countries-grid">
        {globalVisits.map((item, idx) => (
          <div key={idx} className="country-card">
            <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{item.flag}</div>
            <div className="country-name">{item.country}</div>
            <p style={{ fontSize: '0.74rem', color: '#6B7280', marginTop: '0.35rem', lineHeight: '1.4' }}>
              {item.focus}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
