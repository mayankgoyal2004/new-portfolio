import React from 'react';
import { Lightbulb, Shield, Calendar, CheckCircle2, Cpu, Home } from 'lucide-react';
import { patentsList } from '../../data/patentsData';

export const PatentsSection: React.FC = () => {
  return (
    <section id="patents" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Innovation</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Patents</span>
        </div>
      </div>

      <h2 className="section-title">Patents & Innovation</h2>
      <p className="section-subtitle">
        Four patented inventions and designs registered with the Indian Patent Office (IP India), spanning
        digital communication protocols, AI image processing surveillance, biomedical energy-harvesting IoT, and environmental telemetry.
      </p>
      <div className="section-divider"></div>

      <div className="patents-grid">
        {patentsList.map((patent) => (
          <article key={patent.id} className="patent-card">
            <div className="patent-top-row">
              <span className="patent-number-badge">
                App. No: {patent.patentNumber}
              </span>
              <span className="patent-status-badge">
                {patent.status}
              </span>
            </div>

            <h3 className="patent-title">{patent.title}</h3>

            <div className="patent-domain">Domain: <strong>{patent.domain}</strong></div>

            <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.78rem', color: '#6B7280', fontFamily: 'var(--font-mono)' }}>
              <span>Filing Date: {patent.filingDate}</span>
              <span>•</span>
              <span>Published: {patent.publicationDate}</span>
            </div>

            <p className="patent-desc">{patent.description}</p>

            {patent.keyUtility && patent.keyUtility.length > 0 && (
              <div className="patent-utilities">
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#4A0712', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                  Technical Utilities & Industrial Implementation:
                </div>
                {patent.keyUtility.map((util, uIdx) => (
                  <div key={uIdx} className="patent-util-item">
                    <CheckCircle2 size={13} style={{ color: '#B58A3A', marginTop: '3px', flexShrink: 0 }} />
                    <span>{util}</span>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
