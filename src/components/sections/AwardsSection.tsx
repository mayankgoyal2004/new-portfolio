import React, { useState, useMemo } from 'react';
import { Award, Trophy, Star, ChevronDown, ChevronUp, Calendar, Home } from 'lucide-react';
import { awardsList, AcademicAward } from '../../data/awardsData';

export const AwardsSection: React.FC = () => {
  const [showFullTimeline, setShowFullTimeline] = useState(false);

  const featuredAwards = useMemo(() => {
    return awardsList.slice(0, 6);
  }, []);

  const groupedByYear = useMemo(() => {
    const groups: { [year: string]: AcademicAward[] } = {};
    awardsList.forEach((a) => {
      const y = String(a.year);
      if (!groups[y]) groups[y] = [];
      groups[y].push(a);
    });

    const sortedYears = Object.keys(groups).sort((a, b) => {
      const numA = parseInt(a, 10) || 0;
      const numB = parseInt(b, 10) || 0;
      return numB - numA;
    });

    return sortedYears.map((year) => ({
      year,
      awards: groups[year],
    }));
  }, []);

  const displayedYears = showFullTimeline ? groupedByYear : groupedByYear.slice(0, 5);

  return (
    <section id="awards" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Honours</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Awards & Recognition</span>
        </div>
      </div>

      <h2 className="section-title">Awards & Recognition</h2>
      <p className="section-subtitle">
        National and international recognitions conferred by ministries, statutory councils, and academic bodies
        honouring executive university governance and research distinction.
      </p>
      <div className="section-divider"></div>

      {/* Featured Awards Grid */}
      <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="badge-burgundy">Prominent Recognitions</span>
          <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>Key Institutional & Executive Honours</span>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#B58A3A', fontWeight: 600 }}>
          26+ Total Honors Conferred
        </span>
      </div>

      <div className="featured-awards-grid">
        {featuredAwards.map((award) => (
          <article key={award.id} className="featured-award-card">
            <span className="featured-award-badge">
              {award.year} • {award.significance || award.category}
            </span>

            <h3 className="featured-award-title">{award.title}</h3>

            <div className="featured-award-body">Conferring Authority: {award.conferringBody}</div>

            <p className="featured-award-desc">{award.description}</p>
          </article>
        ))}
      </div>

      {/* Complete Recognition Timeline */}
      <div style={{ marginTop: '3.5rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="badge-outline">Chronological Dossier</span>
          <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>Complete Year-by-Year Recognition Archive</span>
        </div>

        <button
          type="button"
          onClick={() => setShowFullTimeline(!showFullTimeline)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.825rem',
            fontWeight: 600,
            color: '#6E0718',
            cursor: 'pointer',
            padding: '0.35rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid #6E0718',
            background: '#FFFFFF',
          }}
        >
          <span>{showFullTimeline ? 'Show Recent Years Only' : `View All ${awardsList.length} Recognitions`}</span>
          {showFullTimeline ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      <div className="awards-timeline">
        {displayedYears.map((group) => (
          <div key={group.year} className="award-timeline-row">
            <div className="award-timeline-year">{group.year}</div>

            <div className="award-timeline-items">
              {group.awards.map((award) => (
                <div key={award.id} className="award-item-row">
                  <div>
                    <h4 className="award-item-title">{award.title}</h4>
                    <div className="award-item-body">
                      Conferred by: <strong>{award.conferringBody}</strong>
                    </div>
                    {award.description && (
                      <p style={{ fontSize: '0.8rem', color: '#4B5563', marginTop: '0.35rem', lineHeight: '1.5' }}>
                        {award.description}
                      </p>
                    )}
                  </div>
                  {award.significance && (
                    <span className="badge-gold" style={{ alignSelf: 'flex-start', flexShrink: 0 }}>
                      {award.significance}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
