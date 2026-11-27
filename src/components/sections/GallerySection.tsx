import React, { useState } from 'react';
import { Image as ImageIcon, Play, Eye, ExternalLink, Home } from 'lucide-react';

interface GalleryItemDef {
  id: string;
  title: string;
  category: 'Leadership' | 'University' | 'Research' | 'Conferences';
  type: 'image' | 'video';
  src: string;
  caption: string;
  youtubeId?: string;
}

interface GallerySectionProps {
  onOpenLightbox: (item: GalleryItemDef) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenLightbox }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const galleryList: GalleryItemDef[] = [
    {
      id: 'gal-vid-01',
      title: 'Leadership Management Workshop at DAV University',
      category: 'Leadership',
      type: 'video',
      src: 'https://img.youtube.com/vi/McyJD5FNOVM/hqdefault.jpg',
      youtubeId: 'McyJD5FNOVM',
      caption: 'Dr. Manoj Kumar conducting Workshop-I on Leadership Management for Deans, Coordinators, and faculty members on strategic institutional governance and change management.',
    },
    {
      id: 'gal-img-01',
      title: 'DAV University Campus Academic Complex',
      category: 'University',
      type: 'image',
      src: '/images/dav_university_campus.jpg',
      caption: 'Main administrative and academic facade of DAV University, Jalandhar, situated on the Jalandhar-Pathankot National Highway.',
    },
    {
      id: 'gal-img-02',
      title: 'University Convocation & Leadership Assembly',
      category: 'Leadership',
      type: 'image',
      src: '/images/leadership_convocation_ceremony.jpg',
      caption: 'Annual Convocation ceremony conferring degrees upon graduating engineers, scientists, and researchers under Prof. (Dr.) Manoj Kumar’s leadership.',
    },
    {
      id: 'gal-img-03',
      title: 'Central University Library & Research Archives',
      category: 'University',
      type: 'image',
      src: '/images/academic_library_hall.jpg',
      caption: 'Modern central university library housing over 100,000 volumes, international journal databases, and digital research terminals.',
    },
    {
      id: 'gal-img-04',
      title: 'Advanced Photonics & Optical Communications Laboratory',
      category: 'Research',
      type: 'image',
      src: '/images/photonics_laser_lab.jpg',
      caption: 'State-of-the-art optical transmission testbeds, fiber splicing equipment, and spectral analyzers utilized for WDM and soliton research.',
    },
    {
      id: 'gal-img-05',
      title: 'DAV Heritage & Educational Foundation',
      category: 'University',
      type: 'image',
      src: '/images/dav_college_jalandhar.jpg',
      caption: 'Celebrating the historical educational legacy of DAV institutions serving national higher education for over a century.',
    },
  ];

  const filteredItems = galleryList.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <section id="gallery" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Documentation</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Photo Gallery</span>
        </div>
      </div>

      <h2 className="section-title">Institutional & Academic Gallery</h2>
      <p className="section-subtitle">
        Visual record of university governance, convocation ceremonies, state-of-the-art photonics laboratories,
        and international leadership workshops.
      </p>
      <div className="section-divider"></div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
        {['All', 'Leadership', 'University', 'Research'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`pub-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat} {cat === 'All' ? `(${galleryList.length})` : ''}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="gallery-grid">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="gallery-card"
            onClick={() => onOpenLightbox(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onOpenLightbox(item);
            }}
          >
            <div className="gallery-thumb-wrapper">
              <img src={item.src} alt={item.title} className="gallery-thumb" />
              {item.type === 'video' && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(0, 0, 0, 0.4)',
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: 'var(--color-burgundy-800)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                    }}
                  >
                    <Play size={22} fill="#FFFFFF" style={{ marginLeft: '3px' }} />
                  </div>
                </div>
              )}
            </div>

            <div className="gallery-caption-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span className="badge-outline" style={{ fontSize: '0.68rem', padding: '0.1rem 0.4rem' }}>
                  {item.category}
                </span>
                <span style={{ fontSize: '0.72rem', color: '#B58A3A', fontWeight: 600 }}>
                  {item.type === 'video' ? 'Video Workshop' : 'Photograph'}
                </span>
              </div>
              <h3 className="gallery-title">{item.title}</h3>
              <p className="gallery-desc">{item.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
