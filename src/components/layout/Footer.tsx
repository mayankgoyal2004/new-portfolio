import React from 'react';
import { executiveProfile } from '../../data/profileData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="academic-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3 className="footer-name">{executiveProfile.fullName}</h3>
          <div className="footer-designation">{executiveProfile.designation}</div>
          <div className="footer-institution">
            DAV University, Jalandhar – 144012, Punjab, India.<br />
            State University recognized by the University Grants Commission (UGC), New Delhi.
          </div>
        </div>

        <div className="footer-links-col">
          <div className="footer-col-title">Academic Dossier</div>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="footer-link"
          >
            About & Biosketch
          </a>
          <a
            href="#positions"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('positions');
            }}
            className="footer-link"
          >
            Academic Appointments
          </a>
          <a
            href="#education"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('education');
            }}
            className="footer-link"
          >
            Education & Qualifications
          </a>
          <a
            href="#research"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('research');
            }}
            className="footer-link"
          >
            Research & Publications (151)
          </a>
        </div>

        <div className="footer-links-col">
          <div className="footer-col-title">Distinctions</div>
          <a
            href="#awards"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('awards');
            }}
            className="footer-link"
          >
            Awards & Recognition
          </a>
          <a
            href="#patents"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('patents');
            }}
            className="footer-link"
          >
            Patents & Innovation (04)
          </a>
          <a
            href="#books"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('books');
            }}
            className="footer-link"
          >
            Books & Chapters (13)
          </a>
          <a
            href="#leadership"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('leadership');
            }}
            className="footer-link"
          >
            Leadership & Initiatives
          </a>
        </div>

        <div className="footer-links-col">
          <div className="footer-col-title">Secretariat</div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="footer-link"
          >
            Contact & Meet Me
          </a>
          <a
            href="mailto:vc@davuniversity.org"
            className="footer-link"
          >
            vc@davuniversity.org
          </a>
          <a
            href={executiveProfile.contact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            davuniversity.org Official Portal
          </a>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div>
          © {new Date().getFullYear()} Prof. (Dr.) Manoj Kumar. All Rights Reserved.
        </div>
        <div>
          Official Academic Dossier & University Leadership Portfolio
        </div>
      </div>
    </footer>
  );
};
