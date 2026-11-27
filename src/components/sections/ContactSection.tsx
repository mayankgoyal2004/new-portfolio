import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Download,
  Send,
  CheckCircle2,
  Clock,
  Building,
  Home
} from 'lucide-react';
import { executiveProfile } from '../../data/profileData';

const LinkedInIcon: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface ContactSectionProps {
  onOpenCvModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenCvModal }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert('Please fill in your name, email, and message.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Secretariat</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Contact & Meet Me</span>
        </div>
      </div>

      <h2 className="section-title">Contact & Meet Me</h2>
      <p className="section-subtitle">
        Official correspondence for academic invitations, research collaborations, doctoral evaluations,
        and university administrative inquiries.
      </p>
      <div className="section-divider"></div>

      <div className="contact-layout">
        {/* Left Column: Official Addresses & Channels */}
        <div className="contact-info-cards">
          <div className="contact-info-card">
            <div className="contact-info-icon">
              <Building size={22} />
            </div>
            <div>
              <div className="contact-info-label">Office of the Vice-Chancellor</div>
              <div className="contact-info-val">
                DAV University, Sarmastpur,<br />
                Jalandhar - Pathankot National Highway (NH 44),<br />
                Jalandhar, Punjab (India) – 144012
              </div>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <Mail size={22} />
            </div>
            <div>
              <div className="contact-info-label">Direct & Official Electronic Mail</div>
              <div className="contact-info-val">
                <a href="mailto:vc@davuniversity.org" style={{ color: '#6E0718', fontWeight: 600 }}>
                  vc@davuniversity.org
                </a>
                <br />
                <a href="mailto:drmanojkumarindia@gmail.com" style={{ color: '#4B5563', fontSize: '0.85rem' }}>
                  drmanojkumarindia@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <Phone size={22} />
            </div>
            <div>
              <div className="contact-info-label">Secretariat Telephone</div>
              <div className="contact-info-val">
                +91-181-2708844 / 2708845
                <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '0.2rem' }}>
                  Office Hours: Monday – Saturday (9:00 AM – 5:00 PM IST)
                </div>
              </div>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <LinkedInIcon size={22} />
            </div>
            <div>
              <div className="contact-info-label">Professional Network</div>
              <div className="contact-info-val">
                <a
                  href={executiveProfile.contact.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#6E0718', textDecoration: 'underline' }}
                >
                  linkedin.com/in/dr-manoj-kumar
                </a>
              </div>
            </div>
          </div>

          {/* Download CV CTA Box */}
          <div
            style={{
              background: 'linear-gradient(135deg, #FAF8F5 0%, #F5F0E6 100%)',
              border: '1px solid var(--color-border-gold)',
              borderRadius: 'var(--radius-md)',
              padding: '1.5rem',
            }}
          >
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: '#4A0712', marginBottom: '0.25rem' }}>
              Academic Dossier & Full CV
            </h4>
            <p style={{ fontSize: '0.8rem', color: '#4B5563', marginBottom: '1rem' }}>
              Download the comprehensive Curriculum Vitae or executive Brief Profile in PDF format.
            </p>
            <button
              type="button"
              onClick={onOpenCvModal}
              className="btn-hero-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Download size={15} />
              <span>Download Curriculum Vitae (PDF)</span>
            </button>
          </div>
        </div>

        {/* Right Column: Contact Message Form */}
        <div className="contact-form-card">
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', color: '#4A0712', marginBottom: '0.35rem' }}>
            Send Academic Inquiry / Meeting Request
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#6B7280', marginBottom: '1.5rem' }}>
            To schedule an institutional meeting, keynote invitation, or research collaboration with the Vice-Chancellor.
          </p>

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
              <CheckCircle2 size={48} style={{ color: '#059669', margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#065F46', marginBottom: '0.5rem' }}>
                Message Dispatched Successfully
              </h4>
              <p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: '1.6', maxWidth: '420px', margin: '0 auto 1.5rem auto' }}>
                Thank you for your correspondence. The Secretariat of the Vice-Chancellor will review your message and respond appropriately.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormState({ name: '', email: '', organization: '', subject: '', message: '' });
                }}
                className="pub-filter-btn active"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Full Name & Salutation *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Prof. / Dr. / Mr. Jane Doe"
                  className="form-input"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">
                    Institutional Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@university.edu"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-org">
                    University / Organization
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={formState.organization}
                    onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                    placeholder="Institution name"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">
                  Purpose of Inquiry / Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="e.g. Keynote Invitation / Ph.D. Evaluation / MoU Discussion"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Correspondence Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Please state the details of your inquiry, suggested dates, or institutional context..."
                  className="form-textarea"
                />
              </div>

              <button type="submit" className="btn-submit-contact">
                <Send size={16} />
                <span>Transmit Formal Correspondence</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
