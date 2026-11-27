import React from 'react';
import { ArrowRight } from 'lucide-react';
import { executiveProfile } from '../../data/profileData';
import { StatStrip } from '../sections/StatStrip';

interface TopHeroBannerProps {
  onNavigate: (sectionId: string) => void;
}

export const TopHeroBanner: React.FC<TopHeroBannerProps> = ({ onNavigate }) => {
  return (
    <section className="top-hero-section" id="about" aria-label="Academic leadership banner">
      {/* Daylight Campus Background with Grand Architecture */}
      <div className="hero-daylight-bg">
        <img
          src="/images/dav_university_campus.jpg"
          alt="DAV University Campus"
          className="hero-campus-photo"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/dav_college_jalandhar.jpg';
          }}
        />
        <div className="hero-daylight-gradient" />
      </div>

      {/* Main Hero Container */}
      <div className="hero-main-container">
        {/* Left Editorial Text Column - 100% Crisp Typography, No Ghosting */}
        <div className="hero-editorial-col">
          <h1 className="hero-name-title">{executiveProfile.fullName}</h1>
          <div className="hero-vc-title">Vice-Chancellor</div>
          <div className="hero-location-text">DAV University, Jalandhar, Punjab, India</div>

          <div className="hero-descriptor-italic">
            Academic Leader <span className="descriptor-pipe">|</span> Researcher <span className="descriptor-pipe">|</span> Innovator
          </div>

          <div className="hero-cta-wrapper">
            <button
              type="button"
              onClick={() => onNavigate('executive-profile')}
              className="hero-know-more-btn"
            >
              <span>Know More About Me</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Portrait & Swooshes - Pure Person Cutout over Elegant Swoosh */}
        <div className="hero-portrait-col">
          {/* Midnight Navy & Gold Vector Swooshes */}
          <svg
            className="hero-swoosh-svg"
            viewBox="0 0 520 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroNavyGrad" x1="1" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#0B132B" />
                <stop offset="65%" stopColor="#111C3D" />
                <stop offset="100%" stopColor="#1B284F" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="heroGoldRibbon" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="35%" stopColor="#F9E29D" />
                <stop offset="70%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#9A741E" />
              </linearGradient>
              <linearGradient id="heroGoldAccent" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#F3E5AB" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.2" />
              </linearGradient>
              <filter id="goldDropShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="-3" dy="5" stdDeviation="6" floodColor="rgba(11, 19, 43, 0.4)" />
              </filter>
            </defs>

            {/* Primary Deep Navy Curved Shape */}
            <path
              d="M260 0 C300 120, 360 220, 520 280 L520 0 Z"
              fill="url(#heroNavyGrad)"
            />

            {/* Elegant Gold Wave Ribbon */}
            <path
              d="M240 0 C280 130, 350 240, 520 310 L520 285 C360 225, 295 125, 258 0 Z"
              fill="url(#heroGoldRibbon)"
              filter="url(#goldDropShadow)"
            />

            {/* Fine Secondary Gold Shimmer Accent Line */}
            <path
              d="M280 0 C320 115, 385 205, 520 255"
              stroke="url(#heroGoldAccent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Clean High-Resolution Cutout of Prof. Manoj Kumar (No Background) */}
          <img
            src="/images/prof_manoj_kumar_cutout_hd.png"
            alt={executiveProfile.fullName}
            className="hero-person-cutout"
          />
        </div>
      </div>

      {/* 6-Item Floating Stat Strip */}
      <StatStrip onNavigate={onNavigate} />
    </section>
  );
};
