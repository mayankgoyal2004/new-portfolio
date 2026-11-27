import React from 'react';
import { X, ExternalLink } from 'lucide-react';

interface LightboxItem {
  id: string;
  title: string;
  category: string;
  type: 'image' | 'video';
  src: string;
  caption: string;
  youtubeId?: string;
}

interface ImageLightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-content-card"
        style={{ maxWidth: '850px', background: '#1A0408', color: '#FFFFFF', border: '1px solid rgba(255, 255, 255, 0.15)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <div>
            <span className="badge-gold" style={{ fontSize: '0.68rem', marginBottom: '0.25rem' }}>
              {item.category} • {item.type.toUpperCase()}
            </span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: '#FFFFFF' }}>
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="modal-close-btn"
            style={{ background: 'rgba(255, 255, 255, 0.15)', color: '#FFFFFF', border: 'none' }}
            aria-label="Close lightbox"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          {item.type === 'video' && item.youtubeId ? (
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: 'var(--radius-md)' }}>
              <iframe
                src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1`}
                title={item.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
              />
            </div>
          ) : (
            <div style={{ maxHeight: '65vh', overflow: 'hidden', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={item.src}
                alt={item.title}
                style={{ width: '100%', maxHeight: '65vh', objectFit: 'contain' }}
              />
            </div>
          )}

          <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.6' }}>
            {item.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
