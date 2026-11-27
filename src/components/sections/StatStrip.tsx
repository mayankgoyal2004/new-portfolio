import React from 'react';
import { BookOpen, Book, Lightbulb, Trophy, Users } from 'lucide-react';

interface StatStripProps {
  onNavigate?: (sectionId: string) => void;
}

export const StatStrip: React.FC<StatStripProps> = ({ onNavigate }) => {
  const stats = [
    {
      icon: Book,
      value: '35+',
      label: 'Years of Teaching & Research Experience',
      target: 'positions',
    },
    {
      icon: BookOpen,
      value: '151+',
      label: 'Research Publications (In Journals / Conferences)',
      target: 'research',
    },
    {
      icon: Book,
      value: '13',
      label: 'Books & Book Chapters',
      target: 'books',
    },
    {
      icon: Lightbulb,
      value: '9',
      label: 'Patents to Credit',
      target: 'patents',
    },
    {
      icon: Trophy,
      value: '26+',
      label: 'National Awards & Fellowships',
      target: 'awards',
    },
    {
      icon: Users,
      value: '26+',
      label: 'MOUs & Academic Linkages',
      target: 'leadership',
    },
  ];

  return (
    <div className="stat-strip-container">
      <div className="stat-strip-card">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="stat-strip-item"
              onClick={() => stat.target && onNavigate && onNavigate(stat.target)}
              role="button"
              tabIndex={0}
            >
              <div className="stat-strip-icon-wrap">
                <Icon size={26} className="stat-strip-icon" strokeWidth={1.75} />
              </div>
              <div className="stat-strip-content">
                <span className="stat-strip-value">{stat.value}</span>
                <span className="stat-strip-label">{stat.label}</span>
              </div>
              {idx < stats.length - 1 && <div className="stat-strip-divider" />}
            </div>
          );
        })}
      </div>
    </div>
  );
};
