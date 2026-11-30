import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TEMPLATES_CATALOG, WEDDING_SAMPLE } from '../data/weddingData';
import '../styles/landing.css';

const CATEGORIES = ['All', 'Luxury', 'Heritage', 'Modern'];

export default function TemplatesPage() {
  const [guestName, setGuestName] = useState('Nama Tamu');
  const [category, setCategory] = useState('All');

  const encodedGuest = encodeURIComponent(guestName.trim() || 'Nama Tamu');
  const filtered =
    category === 'All'
      ? TEMPLATES_CATALOG
      : TEMPLATES_CATALOG.filter((t) => t.category === category);

  return (
    <div className="ik-page">
      <header className="ik-nav">
        <div className="container ik-nav-inner">
          <Link to="/" className="ik-wordmark">
            InviteKita
          </Link>
          <nav className="ik-nav-links" aria-label="Main navigation">
            <Link to="/" className="ik-nav-link">
              Home
            </Link>
            <Link to="/templates" className="ik-nav-link">
              Templates ({TEMPLATES_CATALOG.length})
            </Link>
          </nav>
        </div>
      </header>

      <main className="ik-section">
        <div className="container">
          <div className="ik-section-header">
            <h1 className="ik-h1" style={{ marginBottom: 10 }}>
              Template catalog
            </h1>
            <p className="ik-lead" style={{ margin: 0 }}>
              Previewing {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName},{' '}
              {WEDDING_SAMPLE.dateNumeric} at {WEDDING_SAMPLE.venue.name}.
            </p>
          </div>

          <div className="ik-guest-bar" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
              <label htmlFor="guest-name-input" style={{ fontWeight: 500, fontSize: 14 }}>
                Test guest name
              </label>
              <input
                id="guest-name-input"
                className="ik-input"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter guest name"
              />
            </div>

            <div className="ik-tabs" role="tablist" aria-label="Filter templates by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`ik-tab-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="ik-grid-3">
            {filtered.map((tpl) => (
              <article key={tpl.slug} className="ik-card">
                <img src={tpl.previewImage} alt={`${tpl.name} preview`} className="ik-card-img" loading="lazy" />
                <div className="ik-card-body">
                  <div className="ik-swatches" aria-label="Color palette">
                    {tpl.palette.map((hex) => (
                      <span key={hex} className="ik-swatch" style={{ background: hex }} />
                    ))}
                  </div>
                  <h2 style={{ fontSize: 20, fontWeight: 600, margin: '0 0 4px' }}>{tpl.name}</h2>
                  <p style={{ fontSize: 13, color: 'var(--color-muted)', margin: '0 0 10px' }}>
                    {tpl.category} · {tpl.style}
                  </p>
                  <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--color-ink-2)', margin: '0 0 16px', flex: 1 }}>
                    {tpl.summary}
                  </p>
                  <Link to={`/templates/${tpl.slug}?to=${encodedGuest}`} className="ik-btn">
                    Open {tpl.name}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <footer className="ik-footer">
        <div className="container ik-footer-inner">
          <span className="ik-wordmark">InviteKita</span>
          <div className="ik-footer-links">
            <Link to="/">Back to overview</Link>
            {TEMPLATES_CATALOG.slice(0, 4).map((t) => (
              <Link key={t.slug} to={`/templates/${t.slug}?to=${encodedGuest}`}>
                {t.name}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
