import React from 'react';
import {
  FlaskConical,
  ArrowRight,
  BookOpen,
  Book,
  Lightbulb,
  Trophy
} from 'lucide-react';

interface ResearchVisionBannerProps {
  onNavigate: (sectionId: string) => void;
}

export const ResearchVisionBanner: React.FC<ResearchVisionBannerProps> = ({
  onNavigate,
}) => {
  const highlights = [
    {
      icon: BookOpen,
      value: '151+',
      label: 'Publications',
      target: 'research',
    },
    {
      icon: Book,
      value: '13',
      label: 'Books',
      target: 'books',
    },
    {
      icon: Lightbulb,
      value: '9',
      label: 'Patents',
      target: 'patents',
    },
    {
      icon: Trophy,
      value: '26+',
      label: 'Awards',
      target: 'awards',
    },
  ];

  return (
    <section className="research-vision-section">
      <div className="research-vision-grid">
        {/* Left Dark Navy Banner with Microscope Image */}
        <div className="research-vision-card">
          <div className="vision-bg-image-wrap">
            <img
              src="/images/photonics_laser_lab.jpg"
              alt="Optical Research & Microscopy Laboratory"
              className="vision-bg-img"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/academic_library_hall.jpg';
              }}
            />
            <div className="vision-dark-overlay" />
          </div>

          <div className="vision-content">
            <div className="vision-icon-badge">
              <FlaskConical size={22} className="vision-flask-icon" />
            </div>

            <h3 className="vision-title">Research &amp; Academic Vision</h3>
            <p className="vision-tagline">
              &ldquo;Advancing knowledge through research, fostering innovation, and shaping a better tomorrow.&rdquo;
            </p>

            <button
              type="button"
              onClick={() => onNavigate('research')}
              className="vision-explore-btn"
            >
              <span>Explore Research</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Right Section: Key Highlights 4-card strip */}
        <div className="key-highlights-container">
          <div className="highlights-header">
            <span className="highlights-dash">—</span>
            <span className="highlights-title">Key Highlights</span>
          </div>

          <div className="highlights-cards-row">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="highlight-mini-card"
                  onClick={() => onNavigate(item.target)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="highlight-icon-wrap">
                    <Icon size={26} className="highlight-icon" strokeWidth={1.75} />
                  </div>
                  <div className="highlight-value">{item.value}</div>
                  <div className="highlight-label">{item.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
