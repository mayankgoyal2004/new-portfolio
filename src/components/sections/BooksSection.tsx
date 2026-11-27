import React, { useState } from 'react';
import { BookOpen, Bookmark, FileText, CheckCircle2, Home } from 'lucide-react';
import { booksList } from '../../data/booksData';

export const BooksSection: React.FC = () => {
  const [filterType, setFilterType] = useState<'All' | 'Authored' | 'Chapter'>('All');

  const filteredBooks = booksList.filter((b) => {
    if (filterType === 'All') return true;
    return b.type === filterType;
  });

  return (
    <section id="books" className="dossier-section" style={{ paddingTop: '2.5rem' }}>
      {/* Top Header Row: Kicker on left, Breadcrumb on right */}
      <div className="biosketch-top-row">
        <div className="section-kicker" style={{ margin: 0 }}>Authorship</div>
        <div className="breadcrumb-nav" style={{ margin: 0 }}>
          <Home size={14} style={{ color: 'var(--color-burgundy-800)' }} />
          <a href="#about">Home</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Books & Chapters</span>
        </div>
      </div>

      <h2 className="section-title">Books & Book Chapters</h2>
      <p className="section-subtitle">
        Authored and co-authored graduate textbooks, LabVIEW programming volumes,
        and international Springer research handbook chapters.
      </p>
      <div className="section-divider"></div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => setFilterType('All')}
          className={`pub-filter-btn ${filterType === 'All' ? 'active' : ''}`}
        >
          All Volumes ({booksList.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterType('Authored')}
          className={`pub-filter-btn ${filterType === 'Authored' ? 'active' : ''}`}
        >
          Authored Textbooks ({booksList.filter((b) => b.type === 'Authored').length})
        </button>
        <button
          type="button"
          onClick={() => setFilterType('Chapter')}
          className={`pub-filter-btn ${filterType === 'Chapter' ? 'active' : ''}`}
        >
          Book Chapters ({booksList.filter((b) => b.type === 'Chapter').length})
        </button>
      </div>

      {/* Books Grid */}
      <div className="books-grid">
        {filteredBooks.map((book) => (
          <article key={book.id} className="book-card">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="book-type-badge">
                  {book.type === 'Authored' ? 'Textbook' : 'Research Chapter'}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontFamily: 'var(--font-mono)' }}>
                  {book.id}
                </span>
              </div>

              <h3 className="book-title" style={{ marginTop: '0.75rem' }}>
                {book.title}
              </h3>

              <div className="book-authors">{book.authors}</div>

              {book.description && (
                <p style={{ fontSize: '0.825rem', color: '#4B5563', lineHeight: '1.55', marginTop: '0.75rem' }}>
                  {book.description}
                </p>
              )}
            </div>

            <div className="book-details">
              <div>
                Publisher: <strong>{book.publisher}</strong> {book.location ? `(${book.location})` : ''}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Year: <strong>{book.year}</strong></span>
                {book.isbn && (
                  <span className="book-isbn">ISBN: {book.isbn}</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
