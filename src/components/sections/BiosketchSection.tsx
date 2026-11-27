import React, { useState } from 'react';
import {
  Users,
  FileText,
  GraduationCap,
  BookOpen,
  Lightbulb,
  Award,
  Globe2,
  CheckCircle2,
  Briefcase,
  Home
} from 'lucide-react';
import { executiveProfile } from '../../data/profileData';

export const BiosketchSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'summary' | 'journey' | 'leadership' | 'research'>('summary');

  const stats = [
    {
      icon: Users,
      value: '35+',
      label: 'Years of Teaching & Research Experience',
      bgColor: '#801426',
    },
    {
      icon: FileText,
      value: '150+',
      label: 'Research Publications in Leading Journals & Conferences',
      bgColor: '#B6475C',
    },
    {
      icon: GraduationCap,
      value: '09',
      label: 'Ph.D. Scholars Supervised & Awarded',
      bgColor: '#5B4B8A',
    },
    {
      icon: BookOpen,
      value: '09',
      label: 'Books Authored / Co-authored',
      bgColor: '#2E7D5B',
    },
    {
      icon: Lightbulb,
      value: '04',
      label: 'Patents to Credit (Published & Granted)',
      bgColor: '#C48B28',
    },
  ];

  return (
    <section id="about" className="dossier-section" style={{ paddingTop: '2rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>About</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">About Biosketch</span>
        </div>
      </div>

      <h2 className="section-title">Biosketch</h2>
      <div className="section-divider"></div>

      {/* 3-Column Biosketch Row matching reference layout: Text (Left), Photo (Center), Quote Card (Right) */}
      <div className="biosketch-trio-row">
        {/* Left Column: Biography Paragraphs */}
        <div className="biosketch-trio-bio">
          <p className="bio-lead-paragraph">
            Prof. (Dr.) Manoj Kumar is an eminent academician, administrator, and researcher with a passion
            for innovation in education, research and societal development. He is the Vice-Chancellor of
            DAV University, Jalandhar, and has over 35 years of rich experience in teaching, research and
            academic leadership.
          </p>

          <p className="bio-paragraph">
            He received his B.E. (Electronics & Communication Engineering) in 1990, M.Tech. (Electronics & Communication
            Engineering) in 2001 (Silver Medalist) and Ph.D. from Punjab Technical University, Jalandhar in 2007. He is a
            CMI Level 5 Certified in Leadership Management from the Chartered Management Institute, UK, and was selected
            for the UK study tour by AICTE & British Council under the UKIERI project in 2019. He is a Master Trainer in
            'Leadership Management Program', duly recognized by AICTE & British Council.
          </p>

          <p className="bio-paragraph">
            Prof. Manoj Kumar has supervised 09 Ph.D. scholars, published 150+ research articles in leading journals and
            conference proceedings, authored 09 books, and has 04 patents to his credit. He is currently serving as
            Dean's Visiting Scholar, University of Memphis School of Public Health, USA since Aug 1, 2024. He is the
            President of Jalandhar Management Association (JMA) under the aegis of All India Management Association (AIMA)
            and holds the position of Honorary Colonel / Colonel Commandant in the National Cadet Corps (NCC) since May 2026.
          </p>
        </div>

        {/* Center Column: Portrait Photo */}
        <div className="biosketch-trio-photo-card">
          <img
            src="/images/prof_manoj_kumar.jpg"
            alt="Prof. (Dr.) Manoj Kumar"
            className="biosketch-trio-img"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/iamge-2.webp';
            }}
          />
        </div>

        {/* Right Column: Quote Card */}
        <div className="biosketch-trio-quote-card">
          <div className="quote-mark">“</div>
          <p className="quote-body">
            "{executiveProfile.quote}"
          </p>
          <div className="quote-footer">
            <div className="quote-speaker-name">Prof. (Dr.) Manoj Kumar</div>
            <div className="quote-speaker-role">Vice-Chancellor</div>
            <div className="quote-speaker-inst">DAV University, Jalandhar</div>
          </div>
        </div>
      </div>

      {/* 5 Key Metric Cards Row */}
      <div className="stat-strip-row" aria-label="Key academic metrics">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="stat-pill-card">
              <div
                className="stat-pill-icon-box"
                style={{ backgroundColor: s.bgColor }}
              >
                <Icon size={20} color="#FFFFFF" />
              </div>
              <div className="stat-pill-text-col">
                <div className="stat-pill-number">{s.value}</div>
                <div className="stat-pill-label">{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progressive Academic Dossier Exploration Tabs */}
      <div style={{ marginTop: '2.5rem' }}>
        <div className="biosketch-tabs-nav" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'summary'}
            onClick={() => setActiveTab('summary')}
            className={`biosketch-tab-btn ${activeTab === 'summary' ? 'active' : ''}`}
          >
            Executive Summary
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'journey'}
            onClick={() => setActiveTab('journey')}
            className={`biosketch-tab-btn ${activeTab === 'journey' ? 'active' : ''}`}
          >
            Academic Journey
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'leadership'}
            onClick={() => setActiveTab('leadership')}
            className={`biosketch-tab-btn ${activeTab === 'leadership' ? 'active' : ''}`}
          >
            Leadership Profile
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'research'}
            onClick={() => setActiveTab('research')}
            className={`biosketch-tab-btn ${activeTab === 'research' ? 'active' : ''}`}
          >
            Research Profile
          </button>
        </div>

        <div className="biosketch-tab-content">
          {activeTab === 'summary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: '#4A0712' }}>
                <Award size={16} color="#B58A3A" />
                <span>Institutional Leadership & Accolades</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: '1.65' }}>
                Under his visionary stewardship, DAV University and DAVIET have earned landmark recognitions: NAAC Grade 'A'
                Accreditation, National Sports & Physical Education Award 2026, Service Export Promotion Council (SEPC) Education
                Excellence Awards 2024 & 2025 (Ministry of Commerce & Industry, Govt. of India), and Digii100 Top 100 Higher-Ed
                Digital Transformation rankings.
              </p>
            </div>
          )}

          {activeTab === 'journey' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: '#4A0712' }}>
                <Briefcase size={16} color="#B58A3A" />
                <span>Three Decades of Educational Evolution</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: '1.65' }}>
                From his beginnings as a Lecturer in Electronics & Communication Engineering in 1990 to Principal of DAV Institute
                of Engineering & Technology (DAVIET), Group Director at CT Group, and now Vice-Chancellor of DAV University, Dr. Kumar
                has championed meritocratic administration, NBA/NAAC outcome-based education, and faculty research empowerment.
              </p>
            </div>
          )}

          {activeTab === 'leadership' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: '#4A0712' }}>
                <Globe2 size={16} color="#B58A3A" />
                <span>Global Certifications & University Governance</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: '1.65' }}>
                Certified CMI Level 5 Leader (UK) and recognized AICTE-UKIERI Master Trainer. He has mentored institutions
                nationally as an official NBA & NAAC Program Assessor and serves as Academic Advisor to the National Cyber Safety
                and Security Standards.
              </p>
            </div>
          )}

          {activeTab === 'research' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: '#4A0712' }}>
                <CheckCircle2 size={16} color="#B58A3A" />
                <span>Photonics, Soliton Transmission & Smart IoT</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: '1.65' }}>
                Dr. Kumar's research spans optical soliton propagation, dispersion-managed WDM systems, Radio-over-Fibre (RoF),
                and embedded smart sensing devices for healthcare and environmental telemetry, published in leading IEEE, Springer,
                and Elsevier publications.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
