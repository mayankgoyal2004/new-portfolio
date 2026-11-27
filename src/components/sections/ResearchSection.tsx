import React, { useState, useMemo } from 'react';
import {
  FileText,
  Search,
  ExternalLink,
  Filter,
  Sparkles,
  Wifi,
  Radio,
  Cpu,
  Layers,
  Network,
  Activity,
  Sliders,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Home,
  CheckCircle2,
  X
} from 'lucide-react';
import { allPublications, Publication } from '../../data/publicationsData';

interface ParsedPub {
  id: string;
  authors: string;
  title: string;
  venue: string;
  year?: number | null;
  category: 'Journal' | 'Conference';
  isSci?: boolean;
  isScopus?: boolean;
  isIeee?: boolean;
  isSpringer?: boolean;
  doi?: string | null;
}

function parseCitation(pub: Publication): ParsedPub {
  const text = pub.rawCitation.trim();
  const match = text.match(/^(.*?)[“"](.*?)[”"],?\s*(.*)$/);

  if (match) {
    return {
      id: pub.id,
      authors: match[1].replace(/^[0-9]+[\.\)]\s*/, '').trim(),
      title: match[2].trim(),
      venue: match[3].replace(/https?:\/\/\S+/gi, '').trim(),
      year: pub.year,
      category: pub.category,
      isSci: pub.isSci,
      isScopus: pub.isScopus,
      isIeee: pub.isIeee,
      isSpringer: pub.isSpringer,
      doi: pub.doi,
    };
  }

  return {
    id: pub.id,
    authors: 'Prof. (Dr.) Manoj Kumar et al.',
    title: text.replace(/^[0-9]+[\.\)]\s*/, '').replace(/https?:\/\/\S+/gi, ''),
    venue: pub.category === 'Journal' ? 'International Journal' : 'International Conference Proceedings',
    year: pub.year,
    category: pub.category,
    isSci: pub.isSci,
    isScopus: pub.isScopus,
    isIeee: pub.isIeee,
    isSpringer: pub.isSpringer,
    doi: pub.doi,
  };
}

export const ResearchSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'All' | 'Journal' | 'Conference' | 'Indexed'>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [showAllMode, setShowAllMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const researchDomains = [
    {
      title: 'Broadband Optical Wireless Communications',
      description: 'Free-space optics (FSO), atmospheric turbulence mitigation, and ultra-high-speed terrestrial optical interconnects.',
      icon: Wifi,
    },
    {
      title: 'Dispersion Compensation & Soliton Transmission',
      description: 'Path-averaged soliton propagation, fiber dispersion slope management, and nonlinear Kerr effect suppression.',
      icon: Activity,
    },
    {
      title: 'Dense WDM Systems & Networks',
      description: 'Multi-wavelength dense optical transmission, optical orthogonal code division (OCDMA), and PON contention algorithms.',
      icon: Layers,
    },
    {
      title: 'Radio-over-Fibre (RoF) Technology',
      description: 'Seamless integration of millimeter-wave wireless signals over optical fiber links for 5G/6G fronthaul networks.',
      icon: Radio,
    },
    {
      title: 'Fibre Nonlinearities & Impairment Mitigation',
      description: 'Simulative investigations on self-phase modulation (SPM), cross-phase modulation (XPM), and four-wave mixing (FWM).',
      icon: Sliders,
    },
    {
      title: 'Wireless Sensor Networks (WSN) & IoT',
      description: 'Low-power energy-harvesting biomedical sensing, environmental telemetry, and real-time smart surveillance architectures.',
      icon: Cpu,
    },
    {
      title: 'Computer Communication & Network Protocols',
      description: 'Routing protocols, quality of service (QoS) guarantees, and secure multi-network communications telemetry.',
      icon: Network,
    },
    {
      title: 'Higher Education Leadership & Pedagogy',
      description: 'Outcome-based education (OBE), NEP 2020 institutional governance, and UKIERI leadership capacity building.',
      icon: BookOpen,
    },
  ];

  const parsedPubs = useMemo(() => {
    return allPublications.map(parseCitation);
  }, []);

  const years = useMemo(() => {
    const set = new Set<number>();
    parsedPubs.forEach((p) => {
      if (p.year) set.add(p.year);
    });
    return Array.from(set).sort((a, b) => b - a);
  }, [parsedPubs]);

  const filteredPubs = useMemo(() => {
    return parsedPubs.filter((pub) => {
      if (selectedType === 'Journal' && pub.category !== 'Journal') return false;
      if (selectedType === 'Conference' && pub.category !== 'Conference') return false;
      if (selectedType === 'Indexed' && !pub.isSci && !pub.isScopus && !pub.isIeee && !pub.isSpringer) return false;

      if (selectedYear !== 'All' && String(pub.year) !== selectedYear) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inTitle = pub.title.toLowerCase().includes(q);
        const inAuthors = pub.authors.toLowerCase().includes(q);
        const inVenue = pub.venue.toLowerCase().includes(q);
        if (!inTitle && !inAuthors && !inVenue) return false;
      }

      return true;
    });
  }, [parsedPubs, selectedType, selectedYear, searchQuery]);

  const totalPages = Math.ceil(filteredPubs.length / itemsPerPage);
  const displayedPubs = useMemo(() => {
    if (!showAllMode && !searchQuery && selectedType === 'All' && selectedYear === 'All') {
      return filteredPubs.slice(0, 8);
    }
    const start = (currentPage - 1) * itemsPerPage;
    return filteredPubs.slice(start, start + itemsPerPage);
  }, [filteredPubs, showAllMode, searchQuery, selectedType, selectedYear, currentPage]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    const pubListEl = document.getElementById('publications-repo');
    if (pubListEl) {
      pubListEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section id="research" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Scholarship</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Publications</span>
        </div>
      </div>

      <h2 className="section-title">Research & Publications</h2>
      <p className="section-subtitle">
        Over three decades of scholarly investigations in photonics, optical wireless communications,
        dispersion-managed soliton transmission, and smart environmental/health IoT systems.
      </p>
      <div className="section-divider"></div>

      {/* Hero Statistics Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '1rem',
          background: 'linear-gradient(135deg, #FAF8F5 0%, #F5F0E6 100%)',
          padding: '1.5rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border-gold)',
          marginBottom: '2.5rem',
          boxShadow: 'var(--shadow-subtle)',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: '#6E0718', lineHeight: 1 }}>151</div>
          <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#4B5563', textTransform: 'uppercase', marginTop: '0.35rem' }}>Research Articles</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: '#6E0718', lineHeight: 1 }}>09</div>
          <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#4B5563', textTransform: 'uppercase', marginTop: '0.35rem' }}>Ph.D. Scholars Supervised</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: '#6E0718', lineHeight: 1 }}>19</div>
          <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#4B5563', textTransform: 'uppercase', marginTop: '0.35rem' }}>M.Tech. Theses Supervised</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: '#6E0718', lineHeight: 1 }}>04</div>
          <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#4B5563', textTransform: 'uppercase', marginTop: '0.35rem' }}>Registered Patents</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: '#6E0718', lineHeight: 1 }}>09</div>
          <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#4B5563', textTransform: 'uppercase', marginTop: '0.35rem' }}>Books Authored</div>
        </div>
      </div>

      {/* Research Thrust Areas */}
      <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="badge-burgundy">Research Thrust Areas</span>
          <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>Core Technical Disciplines</span>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#B58A3A', fontWeight: 600 }}>8 Specialization Fields</span>
      </div>

      <div className="research-interests-grid">
        {researchDomains.map((domain, dIdx) => {
          const Icon = domain.icon;
          return (
            <div key={dIdx} className="interest-card">
              <div className="interest-icon">
                <Icon size={18} />
              </div>
              <h4 className="interest-title">{domain.title}</h4>
              <p style={{ fontSize: '0.78rem', color: '#6B7280', lineHeight: '1.45' }}>
                {domain.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Publications Archive */}
      <div id="publications-repo" style={{ marginTop: '3.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <div className="section-kicker">Repository</div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: '#4A0712' }}>
              Publications Archive
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#6B7280' }}>
              Search across 151 peer-reviewed international journal articles and conference proceedings.
            </p>
          </div>

          {!showAllMode && !searchQuery && selectedType === 'All' && selectedYear === 'All' ? (
            <button
              type="button"
              onClick={() => {
                setShowAllMode(true);
                setCurrentPage(1);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.825rem',
                fontWeight: 600,
                color: '#6E0718',
                border: '1px solid #6E0718',
                padding: '0.45rem 1rem',
                borderRadius: 'var(--radius-sm)',
                background: '#FFFFFF',
                boxShadow: 'var(--shadow-subtle)',
              }}
            >
              <span>Explore All 151 Publications</span>
              <ChevronRight size={15} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setShowAllMode(false);
                setSearchQuery('');
                setSelectedType('All');
                setSelectedYear('All');
                setCurrentPage(1);
              }}
              style={{
                fontSize: '0.825rem',
                fontWeight: 600,
                color: '#6E0718',
                textDecoration: 'underline',
              }}
            >
              Reset to Featured Papers
            </button>
          )}
        </div>

        {/* Filter Controls Bar */}
        <div className="pub-controls-bar">
          <div className="pub-search-input-wrapper">
            <Search className="pub-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAllMode(true);
                setCurrentPage(1);
              }}
              placeholder="Search by keywords, title, author, or journal..."
              className="pub-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="pub-filter-tabs">
            <button
              type="button"
              onClick={() => {
                setSelectedType('All');
                setCurrentPage(1);
              }}
              className={`pub-filter-btn ${selectedType === 'All' ? 'active' : ''}`}
            >
              All ({parsedPubs.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedType('Journal');
                setShowAllMode(true);
                setCurrentPage(1);
              }}
              className={`pub-filter-btn ${selectedType === 'Journal' ? 'active' : ''}`}
            >
              Journals ({parsedPubs.filter((p) => p.category === 'Journal').length})
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedType('Conference');
                setShowAllMode(true);
                setCurrentPage(1);
              }}
              className={`pub-filter-btn ${selectedType === 'Conference' ? 'active' : ''}`}
            >
              Conferences ({parsedPubs.filter((p) => p.category === 'Conference').length})
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedType('Indexed');
                setShowAllMode(true);
                setCurrentPage(1);
              }}
              className={`pub-filter-btn ${selectedType === 'Indexed' ? 'active' : ''}`}
            >
              SCI / Scopus
            </button>
          </div>

          <select
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setShowAllMode(true);
              setCurrentPage(1);
            }}
            className="pub-year-select"
            aria-label="Filter publications by year"
          >
            <option value="All">All Years</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {/* Status Indicator */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontSize: '0.8rem', color: '#6B7280' }}>
          <div>
            Showing <strong>{displayedPubs.length}</strong> of <strong>{filteredPubs.length}</strong> publications
            {!showAllMode && !searchQuery && selectedType === 'All' && selectedYear === 'All' && ' (Featured Selection)'}
          </div>
          {totalPages > 1 && (showAllMode || searchQuery || selectedType !== 'All' || selectedYear !== 'All') && (
            <div>
              Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
            </div>
          )}
        </div>

        {/* Publication Cards List */}
        <div className="publications-list">
          {displayedPubs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', background: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <p style={{ color: '#6B7280', fontSize: '0.95rem' }}>No publications matched your search criteria.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedType('All');
                  setSelectedYear('All');
                }}
                style={{ marginTop: '0.75rem', color: '#6E0718', fontWeight: 600, fontSize: '0.85rem' }}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            displayedPubs.map((pub) => (
              <article key={pub.id} className="publication-card">
                <div className="pub-meta-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="pub-type-badge">{pub.category}</span>
                    {pub.isSci && <span className="badge-gold">SCI Indexed</span>}
                    {pub.isScopus && <span className="badge-outline">Scopus</span>}
                    {pub.isIeee && <span className="badge-outline">IEEE</span>}
                    {pub.isSpringer && <span className="badge-outline">Springer</span>}
                  </div>
                  {pub.year && <span className="pub-year">{pub.year}</span>}
                </div>

                <h4 className="pub-title">{pub.title}</h4>

                <div className="pub-authors">{pub.authors}</div>

                <div className="pub-journal-details">
                  <span className="pub-journal-name">{pub.venue}</span>
                </div>

                {pub.doi && (
                  <div className="pub-actions-row">
                    <a
                      href={pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pub-doi-link"
                      title="Open publication through official DOI"
                    >
                      <ExternalLink size={13} />
                      <span>View Publication (DOI: {pub.doi.replace('https://doi.org/', '')})</span>
                    </a>
                    <span style={{ fontSize: '0.7rem', color: '#9CA3AF', fontFamily: 'var(--font-mono)' }}>
                      ID: {pub.id}
                    </span>
                  </div>
                )}
              </article>
            ))
          )}
        </div>

        {/* Pagination Controls */}
        {(showAllMode || searchQuery || selectedType !== 'All' || selectedYear !== 'All') && totalPages > 1 && (
          <div className="pub-pagination-bar">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="pagination-btn"
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>

            <span style={{ fontSize: '0.825rem', color: '#4B5563', fontWeight: 500 }}>
              Page {currentPage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="pagination-btn"
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
