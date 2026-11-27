import React, { useState } from 'react';
import { ShieldCheck, Award, CheckCircle, BookOpen, ExternalLink, Globe2, Home } from 'lucide-react';
import { affiliationsList } from '../../data/affiliationsData';
import { executiveCertifications } from '../../data/educationData';

export const AffiliationsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'fellows' | 'life' | 'certifications'>('all');

  const filteredAffiliations = affiliationsList.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'fellows') return item.category.toLowerCase().includes('fellow');
    if (activeTab === 'life') return item.category.toLowerCase().includes('life');
    return true;
  });

  return (
    <section id="affiliations" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Governance</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Professional Affiliations</span>
        </div>
      </div>

      <h2 className="section-title">Professional Affiliations & Certifications</h2>
      <p className="section-subtitle">
        Fellowships, elected memberships in apex professional and engineering bodies, and executive leadership
        certifications from premier international institutions.
      </p>
      <div className="section-divider"></div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <button
          type="button"
          onClick={() => setActiveTab('all')}
          className={`pub-filter-btn ${activeTab === 'all' ? 'active' : ''}`}
        >
          All Affiliations ({affiliationsList.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('fellows')}
          className={`pub-filter-btn ${activeTab === 'fellows' ? 'active' : ''}`}
        >
          Fellowships ({affiliationsList.filter((a) => a.category.toLowerCase().includes('fellow')).length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('life')}
          className={`pub-filter-btn ${activeTab === 'life' ? 'active' : ''}`}
        >
          Life Memberships ({affiliationsList.filter((a) => a.category.toLowerCase().includes('life')).length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('certifications')}
          className={`pub-filter-btn ${activeTab === 'certifications' ? 'active' : ''}`}
        >
          Executive Certifications ({executiveCertifications?.length || 7})
        </button>
      </div>

      {/* Certifications Highlight Grid */}
      {(activeTab === 'all' || activeTab === 'certifications') && (
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge-burgundy">Leadership Credentials</span>
            <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>Accredited International Certifications & Advisory Roles</span>
          </div>

          <div className="affiliations-grid">
            {executiveCertifications &&
              executiveCertifications.map((cert, cIdx) => (
                <div key={cIdx} className="affiliation-card">
                  <div className="affiliation-icon-box">
                    <Award size={20} />
                  </div>
                  <div>
                    <div className="affiliation-role">{cert.issuingBody}</div>
                    <h3 className="affiliation-org">{cert.title}</h3>
                    <div className="affiliation-details">{cert.description}</div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Affiliations Grid */}
      {activeTab !== 'certifications' && (
        <div>
          <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge-outline">Apex Professional Bodies</span>
            <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>National & International Engineering Societies</span>
          </div>

          <div className="affiliations-grid">
            {filteredAffiliations.map((item) => (
              <div key={item.id} className="affiliation-card">
                <div className="affiliation-icon-box">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="affiliation-role">{item.role}</div>
                  <h3 className="affiliation-org">{item.organization}</h3>
                  {item.details && <div className="affiliation-details">{item.details}</div>}
                  {item.period && (
                    <div style={{ fontSize: '0.75rem', color: '#B58A3A', fontWeight: 600, marginTop: '0.35rem' }}>
                      Period: {item.period}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
