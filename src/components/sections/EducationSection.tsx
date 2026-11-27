import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle,
  Home,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Compass
} from 'lucide-react';
import { degrees } from '../../data/educationData';
import { executiveProfile } from '../../data/profileData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Credentials</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Education & Qualification</span>
        </div>
      </div>

      <h2 className="section-title">Education & Qualifications</h2>
      <p className="section-subtitle">
        Doctoral and postgraduate scholarly pedigree in telecommunications, optical solitons,
        and high-speed photonics networks.
      </p>
      <div className="section-divider"></div>

      {/* Degrees Grid */}
      <div className="education-cards-grid">
        {degrees.map((deg, idx) => (
          <div key={idx} className="education-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <span className="edu-year-badge">{deg.year}</span>
              {deg.honors && (
                <span className="badge-gold">
                  <Award size={12} />
                  <span>{deg.honors}</span>
                </span>
              )}
            </div>

            <h3 className="edu-degree">{deg.degree}</h3>
            <div className="edu-field">{deg.field}</div>
            <div className="edu-institution">{deg.institution}</div>

            {deg.description && (
              <p style={{ marginTop: '0.85rem', fontSize: '0.825rem', color: '#4B5563', lineHeight: '1.55', borderTop: '1px solid #EFEAE2', paddingTop: '0.75rem' }}>
                {deg.description}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Fields of Specialization & Academic Expertise */}
      <div className="specializations-box">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
          <Compass size={18} style={{ color: '#B58A3A' }} />
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#4A0712' }}>
            Fields of Specialization & Academic Disciplines
          </h3>
        </div>
        <p style={{ fontSize: '0.85rem', color: '#4B5563', marginBottom: '1.25rem' }}>
          Research and administrative disciplines where Prof. (Dr.) Manoj Kumar has contributed significant original research,
          peer-reviewed literature, patents, and programmatic institutional leadership.
        </p>

        <div className="specialization-tags">
          {executiveProfile.specializations.map((spec, sIdx) => (
            <div key={sIdx} className="specialization-tag">
              <CheckCircle2 size={14} style={{ color: '#B58A3A', flexShrink: 0 }} />
              <span>{spec}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
