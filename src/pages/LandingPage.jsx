import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Monitor,
  ExternalLink,
  Check,
  ChevronDown,
  Link2,
  Calendar,
  MapPin,
  MessageSquareHeart,
  Gift,
  QrCode,
  Sparkles,
} from 'lucide-react';
import { TEMPLATES_CATALOG, WEDDING_SAMPLE } from '../data/weddingData';
import '../styles/landing.css';

const FEATURES = [
  {
    icon: Link2,
    title: 'Personalised guest links',
    desc: 'Append ?to=Guest+Name so every invitation greets your guest on the cover.',
  },
  {
    icon: Calendar,
    title: 'Live countdown timer',
    desc: 'Real-time days, hours, minutes, and seconds counting down to 20 June 2027.',
  },
  {
    icon: MapPin,
    title: 'KLGCC schedule & maps',
    desc: 'Separate Akad Nikah and Resepsi times with direct Google Maps navigation.',
  },
  {
    icon: MessageSquareHeart,
    title: 'Interactive RSVP & wishes',
    desc: 'Guests confirm attendance and leave doa directly in the browser without an app.',
  },
  {
    icon: Gift,
    title: 'Digital gift & copyable bank',
    desc: 'Masked or expandable bank account cards with one-tap copy confirmation.',
  },
  {
    icon: QrCode,
    title: 'Guest QR check-in pass',
    desc: 'Optional digital pass generated for each named guest for smooth reception entry.',
  },
];

const FAQS = [
  {
    q: 'How does guest name personalisation work?',
    a: 'Every template reads the ?to= query parameter from the URL. Type any guest name in the live tester above and watch the cover greeting update immediately.',
  },
  {
    q: 'Can clients customise the couple names, date, and venue?',
    a: 'Yes. This demo uses Afifah & Haziq (20.06.2027 at KLGCC, Kuala Lumpur) as sample data. Every client receives their own custom link, photos, music, and schedule.',
  },
  {
    q: 'Do guests need to download an app to RSVP?',
    a: 'No. All three designs run directly in mobile and desktop browsers on iOS and Android.',
  },
  {
    q: 'Which template should we choose?',
    a: 'Luxury 02 suits formal evening receptions, Instagram V2 feels familiar and playful for social-first couples, and Timeless Monochrome pairs editorial photography with deep burgundy accents.',
  },
];

export default function LandingPage() {
  const [activeSlug, setActiveSlug] = useState(TEMPLATES_CATALOG[0].slug);
  const [guestName, setGuestName] = useState('Nama Tamu');
  const [device, setDevice] = useState('mobile');
  const [openFaq, setOpenFaq] = useState(0);

  const activeTemplate =
    TEMPLATES_CATALOG.find((t) => t.slug === activeSlug) || TEMPLATES_CATALOG[0];
  const encodedGuest = encodeURIComponent(guestName.trim() || 'Nama Tamu');
  const liveRoute = `/templates/${activeTemplate.slug}?to=${encodedGuest}`;

  return (
    <div className="ik-page">
      {/* Sticky Navigation */}
      <header className="ik-nav">
        <div className="container ik-nav-inner">
          <Link to="/" className="ik-wordmark">
            InviteKita
          </Link>
          <nav className="ik-nav-links" aria-label="Main navigation">
            <a href="#templates" className="ik-nav-link">
              Templates
            </a>
            <a href="#how-it-works" className="ik-nav-link">
              How it works
            </a>
            <a href="#pricing" className="ik-nav-link">
              Pricing
            </a>
            <a href="#faq" className="ik-nav-link">
              FAQ
            </a>
            <Link to="/templates" className="ik-btn">
              Browse designs
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero with Live Interactive Preview */}
      <section className="ik-hero">
        <div className="container ik-hero-grid">
          <div>
            <div className="ik-badge">
              <Sparkles size={14} /> Sample: {WEDDING_SAMPLE.bride.shortName} &amp;{' '}
              {WEDDING_SAMPLE.groom.shortName} ({WEDDING_SAMPLE.dateNumeric})
            </div>
            <h1 className="ik-h1">Digital wedding invitations guests actually open</h1>
            <p className="ik-lead">
              Launch a bespoke wedding website in minutes. Preview all {TEMPLATES_CATALOG.length}{' '}
              signature designs live with Afifah &amp; Haziq at KLGCC, Kuala Lumpur.
            </p>

            <div className="ik-tester-box">
              <label
                htmlFor="hero-guest-input"
                style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-ink-2)' }}
              >
                Try guest personalisation (?to=)
              </label>
              <div className="ik-tester-row">
                <input
                  id="hero-guest-input"
                  className="ik-input"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Type a guest name..."
                />
                <Link to={liveRoute} className="ik-btn">
                  Open full <ExternalLink size={15} />
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/templates" className="ik-btn">
                Compare all {TEMPLATES_CATALOG.length} templates
              </Link>
              <a href="#how-it-works" className="ik-btn ik-btn--quiet">
                See how it works
              </a>
            </div>
          </div>

          {/* Interactive Live Template Iframe Stage */}
          <div className="ik-stage">
            <div className="ik-stage-bar">
              <div className="ik-tabs" role="tablist" aria-label="Live template switcher">
                {TEMPLATES_CATALOG.map((tpl) => (
                  <button
                    key={tpl.slug}
                    type="button"
                    role="tab"
                    aria-selected={tpl.slug === activeSlug}
                    className={`ik-tab-btn ${tpl.slug === activeSlug ? 'active' : ''}`}
                    onClick={() => setActiveSlug(tpl.slug)}
                  >
                    {tpl.name}
                  </button>
                ))}
              </div>

              <div className="ik-device-toggle" aria-label="Preview viewport">
                <button
                  type="button"
                  className={`ik-device-btn ${device === 'mobile' ? 'active' : ''}`}
                  onClick={() => setDevice('mobile')}
                >
                  <Smartphone size={13} /> Mobile
                </button>
                <button
                  type="button"
                  className={`ik-device-btn ${device === 'desktop' ? 'active' : ''}`}
                  onClick={() => setDevice('desktop')}
                >
                  <Monitor size={13} /> Desktop
                </button>
              </div>
            </div>

            <div className="ik-iframe-shell">
              <iframe
                key={`${activeTemplate.slug}-${encodedGuest}`}
                src={`${import.meta.env.BASE_URL.replace(/\/$/, '')}${liveRoute}`}
                title={`${activeTemplate.name} live preview`}
                className={`ik-iframe ${device === 'mobile' ? 'is-mobile' : ''}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Card Template Showcase */}
      <section className="ik-section ik-section--alt" id="templates">
        <div className="container">
          <div className="ik-section-header">
            <h2 className="ik-h2">{TEMPLATES_CATALOG.length} signature wedding templates</h2>
            <p className="ik-lead" style={{ margin: 0 }}>
              Each design is crafted for mobile-first readability, 1:1 animations, and effortless
              RSVP collection.
            </p>
          </div>

          <div className="ik-grid-3">
            {TEMPLATES_CATALOG.map((tpl) => (
              <article key={tpl.slug} className="ik-card">
                <img src={tpl.previewImage} alt={tpl.name} className="ik-card-img" loading="lazy" />
                <div className="ik-card-body">
                  <div className="ik-swatches" aria-label="Color palette">
                    {tpl.palette.map((hex) => (
                      <span key={hex} className="ik-swatch" style={{ background: hex }} />
                    ))}
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 600, margin: '0 0 4px' }}>{tpl.name}</h3>
                  <p style={{ fontSize: 13, color: 'var(--color-muted)', margin: '0 0 10px' }}>
                    {tpl.style}
                  </p>
                  <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--color-ink-2)', margin: '0 0 18px', flex: 1 }}>
                    {tpl.summary}
                  </p>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <Link
                      to={`/templates/${tpl.slug}?to=${encodedGuest}`}
                      className="ik-btn"
                      style={{ flex: 1 }}
                    >
                      Open live
                    </Link>
                    <button
                      type="button"
                      className="ik-btn ik-btn--quiet"
                      onClick={() => {
                        setActiveSlug(tpl.slug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      Preview
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="ik-section" id="how-it-works">
        <div className="container">
          <div className="ik-section-header">
            <h2 className="ik-h2">Ready to share in three steps</h2>
            <p className="ik-lead" style={{ margin: 0 }}>
              Built for couples and wedding planners who want a refined digital experience without
              code.
            </p>
          </div>

          <div className="ik-grid-3">
            <div className="ik-step-card">
              <div className="ik-step-num">01</div>
              <h3 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px' }}>Pick your design</h3>
              <p style={{ fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.6, margin: 0 }}>
                Choose between Luxury 02, Instagram V2, or Timeless Monochrome based on your wedding
                aesthetic.
              </p>
            </div>
            <div className="ik-step-card">
              <div className="ik-step-num">02</div>
              <h3 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px' }}>
                Add couple &amp; venue details
              </h3>
              <p style={{ fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.6, margin: 0 }}>
                Customise names, Akad &amp; Resepsi schedule, KLGCC map links, gallery photos, and
                gift accounts.
              </p>
            </div>
            <div className="ik-step-card">
              <div className="ik-step-num">03</div>
              <h3 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px' }}>
                Send personalised links
              </h3>
              <p style={{ fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.6, margin: 0 }}>
                Share unique WhatsApp links with ?to=Guest+Name and watch RSVPs and doa arrive live.
              </p>
            </div>
          </div>

          <div className="ik-grid-3" style={{ marginTop: 24 }}>
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="ik-feature-card">
                  <Icon size={20} style={{ color: 'var(--color-accent)', marginBottom: 12 }} />
                  <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 6px' }}>{f.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.55, margin: 0 }}>
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="ik-section ik-section--alt" id="pricing">
        <div className="container">
          <div className="ik-section-header">
            <h2 className="ik-h2">Transparent event pricing</h2>
            <p className="ik-lead" style={{ margin: 0 }}>
              One-time payment per celebration. No recurring subscription traps.
            </p>
          </div>

          <div className="ik-pricing-grid">
            <div className="ik-price-card ik-price-card--featured">
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-accent)' }}>
                Most popular for couples
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 600, margin: '6px 0 0' }}>Single Wedding</h3>
              <div className="ik-price-num">RM 79</div>
              <p style={{ fontSize: 14, color: 'var(--color-muted)', margin: 0 }}>
                Everything needed for one unforgettable wedding celebration.
              </p>
              <ul className="ik-check-list">
                <li>
                  <Check size={16} /> Choice of Luxury 02, Instagram V2, or Monochrome
                </li>
                <li>
                  <Check size={16} /> Unlimited ?to= personalised guest links
                </li>
                <li>
                  <Check size={16} /> Live RSVP, wishes guestbook &amp; digital gift cards
                </li>
                <li>
                  <Check size={16} /> Active hosting until after your reception
                </li>
              </ul>
              <Link to="/templates" className="ik-btn" style={{ marginTop: 'auto' }}>
                Choose a template
              </Link>
            </div>

            <div className="ik-price-card">
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-muted)' }}>
                For wedding planners &amp; studios
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 600, margin: '6px 0 0' }}>Studio Pass</h3>
              <div className="ik-price-num">RM 199</div>
              <p style={{ fontSize: 14, color: 'var(--color-muted)', margin: 0 }}>
                Manage multiple client celebrations from one place.
              </p>
              <ul className="ik-check-list">
                <li>
                  <Check size={16} /> All 3 templates unlocked for up to 5 weddings
                </li>
                <li>
                  <Check size={16} /> Custom domain support per client
                </li>
                <li>
                  <Check size={16} /> Exportable RSVP &amp; guest attendance list
                </li>
                <li>
                  <Check size={16} /> Priority onboarding support
                </li>
              </ul>
              <Link to="/templates" className="ik-btn ik-btn--quiet" style={{ marginTop: 'auto' }}>
                Explore templates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="ik-section" id="faq">
        <div className="container">
          <div className="ik-section-header">
            <h2 className="ik-h2">Frequently asked questions</h2>
          </div>

          <div className="ik-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="ik-faq-item">
                  <button
                    type="button"
                    className="ik-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && <div className="ik-faq-a">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="ik-cta-band">
        <div className="container ik-footer-inner">
          <div>
            <h2 className="ik-h2" style={{ color: 'var(--color-accent-ink)', marginBottom: 6 }}>
              Experience Afifah &amp; Haziq&apos;s invitation live
            </h2>
            <p style={{ margin: 0, opacity: 0.88 }}>
              {WEDDING_SAMPLE.dateFormatted} at {WEDDING_SAMPLE.venue.name}
            </p>
          </div>
          <Link to="/templates" className="ik-btn">
            Open template gallery
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="ik-footer">
        <div className="container ik-footer-inner">
          <span className="ik-wordmark">InviteKita</span>
          <div className="ik-footer-links">
            <Link to="/templates">All templates</Link>
            <Link to="/templates/luxury-02?to=Nama+Tamu">Luxury 02</Link>
            <Link to="/templates/instagram-v2?to=Nama+Tamu">Instagram V2</Link>
            <Link to="/templates/monochrome?to=Nama+Tamu">Timeless Monochrome</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
