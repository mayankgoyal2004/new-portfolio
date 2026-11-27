import React, { useState } from 'react';
import {
  GraduationCap,
  Briefcase,
  BookOpen,
  UserCheck,
  ArrowRight,
  Play,
  X
} from 'lucide-react';
import { executiveProfile } from '../../data/profileData';

interface ExecutiveProfileSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const ExecutiveProfileSection: React.FC<ExecutiveProfileSectionProps> = ({
  onNavigate,
}) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const roles = [
    {
      icon: GraduationCap,
      title: 'Vice-Chancellor',
      subtitle: 'DAV University, Jalandhar',
    },
    {
      icon: Briefcase,
      title: 'Former Academician & Researcher',
      subtitle: 'Higher Education Leadership',
    },
    {
      icon: BookOpen,
      title: 'Academic Leader & Guide',
      subtitle: 'Research Supervision & Mentorship',
    },
    {
      icon: UserCheck,
      title: 'Mentor & Visionary',
      subtitle: 'Institutional Governance',
    },
  ];

  return (
    <section className="executive-profile-section" id="executive-profile">
      <div className="executive-profile-card">
        {/* Column 1: Executive Bio */}
        <div className="exec-bio-column">
          <div className="exec-badge">
            <span className="exec-badge-square" />
            <span className="exec-badge-text">About Me</span>
          </div>

          <h2 className="exec-heading">Executive Profile</h2>

          <p className="exec-paragraph">
            Prof. (Dr.) Manoj Kumar is an eminent academician, administrator, and
            researcher with a passion for innovation in education, research and societal
            development. He is the Vice-Chancellor of DAV University, Jalandhar, and has
            over 35 years of rich experience in teaching, research and academic leadership.
          </p>

          <div className="exec-btn-wrapper">
            <button
              type="button"
              onClick={() => onNavigate('positions')}
              className="exec-read-more-btn"
            >
              <span>Read Full Profile</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Column 2: 4 Key Leadership Roles */}
        <div className="exec-roles-column">
          <div className="exec-roles-grid">
            {roles.map((role, idx) => {
              const Icon = role.icon;
              return (
                <div key={idx} className="exec-role-item">
                  <div className="exec-role-icon-box">
                    <Icon size={20} className="exec-role-icon" strokeWidth={1.8} />
                  </div>
                  <div className="exec-role-info">
                    <div className="exec-role-title">{role.title}</div>
                    <div className="exec-role-subtitle">{role.subtitle}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 3: Video Card */}
        <div className="exec-video-column">
          <div
            className="exec-video-card"
            onClick={() => setIsVideoModalOpen(true)}
            role="button"
            tabIndex={0}
            title="Watch Leadership Journey"
          >
            <img
              src="/images/dav_university_campus.jpg"
              alt="DAV University Campus & Leadership"
              className="exec-video-thumb"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/dav_college_jalandhar.jpg';
              }}
            />
            <div className="exec-video-overlay" />

            <div className="exec-play-btn-circle">
              <Play size={24} className="exec-play-triangle" fill="#D4AF37" color="#D4AF37" />
            </div>

            <div className="exec-watch-journey-caption">
              <Play size={13} fill="#FFFFFF" />
              <span>Watch My Journey</span>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsVideoModalOpen(false)}>
          <div
            className="video-modal-dialog"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setIsVideoModalOpen(false)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="video-modal-header">
              <h3>Academic Journey &amp; Institutional Vision</h3>
              <p>Prof. (Dr.) Manoj Kumar &bull; Vice-Chancellor, DAV University, Jalandhar</p>
            </div>

            <div className="video-modal-body">
              <div className="video-responsive-wrap">
                <iframe
                  src="https://www.youtube.com/embed/videoseries?list=UU7-bLw-g9eA"
                  title="DAV University Leadership Journey"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
