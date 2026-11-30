import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  User,
  Calendar,
  Grid,
  Send,
  Gift,
  Music,
  Pause,
  Heart,
  MapPin,
  Copy,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Bookmark,
} from 'lucide-react';
import { WEDDING_SAMPLE } from '../../data/weddingData';
import { useCountdown, useGuestName, useWebAudioMusic } from '../../hooks/useWeddingHelpers';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './InstagramV2.css';

const HIGHLIGHTS = [
  { id: 'kami', label: 'Kami', img: WEDDING_SAMPLE.photos.garden, caption: 'Afifah & Haziq — Together since 2023' },
  { id: 'akad', label: 'Akad Nikah', img: WEDDING_SAMPLE.photos.editorial, caption: 'Akad Nikah · 09:00 MYT · KLGCC Garden Pavilion' },
  { id: 'resepsi', label: 'Resepsi', img: WEDDING_SAMPLE.photos.venue, caption: 'Resepsi · 11:30 MYT · KLGCC Grand Ballroom' },
  { id: 'story', label: 'Our story', img: WEDDING_SAMPLE.photos.monochrome, caption: 'From Bangsar coffee to Bukit Kiara sunset' },
  { id: 'galeri', label: 'Galeri', img: WEDDING_SAMPLE.photos.garden, caption: 'Moments we keep forever' },
  { id: 'gift', label: 'Gift', img: WEDDING_SAMPLE.photos.venue, caption: 'Tanda kasih & doa restu' },
];

const GALLERY_POSTS = [
  { src: WEDDING_SAMPLE.photos.garden, caption: 'Golden hour at Bukit Kiara.' },
  { src: WEDDING_SAMPLE.photos.editorial, caption: 'Countdown to 20.06.2027.' },
  { src: WEDDING_SAMPLE.photos.monochrome, caption: 'Timeless monochrome session.' },
  { src: WEDDING_SAMPLE.photos.venue, caption: 'KLGCC, Kuala Lumpur — our reception hall.' },
  { src: WEDDING_SAMPLE.photos.editorial, caption: 'Two families becoming one.' },
  { src: WEDDING_SAMPLE.photos.garden, caption: 'Save the date: Sunday, 20 June 2027.' },
];

export default function InstagramV2() {
  const guestName = useGuestName('Bapak/Ibu/Saudara/i');
  const countdown = useCountdown(WEDDING_SAMPLE.dateISO);
  const { playing, setPlaying, toggle: toggleMusic } = useWebAudioMusic();

  const [opened, setOpened] = useState(false);
  const [tab, setTab] = useState('grid');
  const [storyIndex, setStoryIndex] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [toast, setToast] = useState('');
  const [wishes, setWishes] = useState(WEDDING_SAMPLE.initialWishes);
  const [rsvp, setRsvp] = useState({ name: '', attendance: 'Hadir', event: 'Semua acara', message: '' });
  const [heartBurst, setHeartBurst] = useState(false);

  useScrollReveal([opened]);

  useEffect(() => {
    if (storyIndex === null) return;
    const timer = setTimeout(() => {
      setStoryIndex((i) => (i + 1 >= HIGHLIGHTS.length ? null : i + 1));
    }, 5000);
    return () => clearTimeout(timer);
  }, [storyIndex]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const handleOpen = () => {
    setOpened(true);
    setPlaying(true);
  };

  const handleRsvp = (e) => {
    e.preventDefault();
    if (!rsvp.name.trim() || !rsvp.message.trim()) return;
    setWishes((prev) => [
      {
        id: Date.now(),
        name: rsvp.name.trim(),
        attendance: rsvp.attendance,
        message: `${rsvp.message.trim()} (${rsvp.event})`,
        time: 'Just now',
        likes: 0,
      },
      ...prev,
    ]);
    setRsvp({ name: '', attendance: 'Hadir', event: 'Semua acara', message: '' });
    showToast('Konfirmasi & doa terkirim.');
  };

  return (
    <div className="ig-page">
      {/* Login-inspired Splash Cover */}
      <div className={`ig-cover ${opened ? 'is-open' : ''}`}>
        <div className="ig-login-card">
          <div className="ig-wordmark">Instagram</div>
          <p style={{ fontSize: 11, letterSpacing: '0.16em', color: '#737373', margin: '4px 0 22px' }}>
            A WEDDING INVITATION
          </p>
          <div className="ig-story-ring">
            <img
              src={WEDDING_SAMPLE.photos.garden}
              alt="Afifah and Haziq"
              className="ig-avatar-cover"
            />
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 600, margin: '14px 0 4px' }}>
            {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
          </h1>
          <p style={{ fontSize: 13, color: '#737373', margin: '0 0 18px' }}>
            {WEDDING_SAMPLE.dateFormattedMalay} · {WEDDING_SAMPLE.venue.name}
          </p>
          <p style={{ fontSize: 12, color: '#262626', margin: '0 0 18px' }}>
            Kepada Yth. <strong>{guestName}</strong>
          </p>
          <button type="button" className="ig-blue-btn" onClick={handleOpen}>
            Buka Undangan
          </button>
          <p style={{ fontSize: 10, letterSpacing: '0.1em', color: '#8e8e8e', marginTop: 22 }}>
            DIBUAT DENGAN CINTA · INVITEKITA
          </p>
        </div>
      </div>

      {/* 3-Column Instagram Web Shell */}
      <div className="ig-shell">
        {/* Left Navigation Sidebar */}
        <aside className="ig-left-nav">
          <div>
            <div style={{ padding: '0 12px 22px' }}>
              <div className="ig-wordmark">Instagram</div>
              <div style={{ fontSize: 10, letterSpacing: '0.14em', color: '#737373' }}>
                WEDDING EDITION
              </div>
            </div>
            <nav>
              <a href="#ig-profil" className="ig-nav-link"><Home size={20} /> Profil</a>
              <a href="#ig-mempelai" className="ig-nav-link"><User size={20} /> Mempelai</a>
              <a href="#ig-acara" className="ig-nav-link"><Calendar size={20} /> Acara</a>
              <a href="#ig-galeri" className="ig-nav-link"><Grid size={20} /> Galeri</a>
              <a href="#ig-rsvp" className="ig-nav-link"><Send size={20} /> Konfirmasi</a>
              <a href="#ig-gift" className="ig-nav-link"><Gift size={20} /> Tanda kasih</a>
              <button type="button" className="ig-nav-link" onClick={toggleMusic}>
                {playing ? <Pause size={20} /> : <Music size={20} />}
                {playing ? 'Jeda musik' : 'Putar musik'}
              </button>
            </nav>
          </div>

          <div>
            <Link to="/templates" className="ig-nav-link" style={{ fontSize: 13, color: '#0095f6' }}>
              <ArrowLeft size={16} /> Back to Templates
            </Link>
            <p style={{ fontSize: 11, color: '#8e8e8e', padding: '0 12px', margin: '4px 0 0' }}>
              InviteKita · Instagram V2
            </p>
          </div>
        </aside>

        {/* Center Feed */}
        <main className="ig-center" id="ig-profil">
          {/* Profile Header */}
          <section className="ig-profile-head">
            <div className="ig-story-ring" style={{ width: 'fit-content' }}>
              <img
                src={WEDDING_SAMPLE.photos.garden}
                alt="Afifah & Haziq avatar"
                className="ig-avatar-profile"
              />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 18, fontWeight: 600 }}>{WEDDING_SAMPLE.igHandle}</span>
                <span
                  style={{
                    fontSize: 11,
                    padding: '3px 8px',
                    border: '1px solid #dbdbdb',
                    borderRadius: 4,
                    color: '#737373',
                  }}
                >
                  wedding invitation
                </span>
              </div>

              <div className="ig-stats">
                <span><strong>6</strong> foto</span>
                <span><strong>3</strong> cerita</span>
                <span><strong className="ig-mono">{countdown.days}</strong> hari lagi</span>
              </div>

              <div style={{ fontSize: 13, lineHeight: 1.5 }}>
                <strong>{WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}</strong>
                <div style={{ color: '#737373' }}>Personal wedding invitation</div>
                <div>{WEDDING_SAMPLE.dateNumeric} · {WEDDING_SAMPLE.venue.name}</div>
                <div style={{ color: '#737373', marginTop: 4 }}>
                  Khusus untuk <strong>{guestName}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <a href="#ig-rsvp" className="ig-blue-btn" style={{ textDecoration: 'none', width: 'auto', flex: 1 }}>
                  Konfirmasi hadir
                </a>
                <button
                  type="button"
                  className="ig-gray-btn"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    showToast('Tautan undangan disalin.');
                  }}
                >
                  Bagikan profil
                </button>
              </div>
            </div>
          </section>

          {/* Story Highlights */}
          <section className="ig-highlights" aria-label="Story highlights">
            {HIGHLIGHTS.map((hl, idx) => (
              <button
                key={hl.id}
                type="button"
                className="ig-hl-item"
                onClick={() => setStoryIndex(idx)}
              >
                <span className="ig-story-ring">
                  <img src={hl.img} alt={hl.label} className="ig-avatar-hl" />
                </span>
                <span>{hl.label}</span>
              </button>
            ))}
          </section>

          {/* Tabs: Postingan / Feed */}
          <div className="ig-tabs" id="ig-galeri">
            <button
              type="button"
              className={`ig-tab ${tab === 'grid' ? 'active' : ''}`}
              onClick={() => setTab('grid')}
            >
              <Grid size={14} /> POSTINGAN
            </button>
            <button
              type="button"
              className={`ig-tab ${tab === 'feed' ? 'active' : ''}`}
              onClick={() => setTab('feed')}
            >
              <Bookmark size={14} /> FEED
            </button>
          </div>

          {tab === 'grid' ? (
            <div className="ig-grid-3">
              {GALLERY_POSTS.map((post, idx) => (
                <img
                  key={idx}
                  src={post.src}
                  alt={post.caption}
                  onClick={() => setLightboxIdx(idx)}
                />
              ))}
            </div>
          ) : (
            <div>
              {GALLERY_POSTS.slice(0, 3).map((post, idx) => (
                <article key={idx} className="ig-card">
                  <div className="ig-card-head">
                    <strong>{WEDDING_SAMPLE.igHandle}</strong>
                    <span style={{ color: '#737373', fontSize: 12 }}>KLGCC, Kuala Lumpur</span>
                  </div>
                  <img
                    src={post.src}
                    alt={post.caption}
                    style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: '12px 16px', fontSize: 13 }}>
                    <strong>{WEDDING_SAMPLE.igHandle}</strong> {post.caption}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Save the Date Post with Frosted Countdown */}
          <article className="ig-card">
            <div className="ig-card-head">
              <strong>{WEDDING_SAMPLE.igHandle}</strong>
              <span style={{ color: '#737373', fontSize: 12 }}>Save the date</span>
            </div>
            <div
              className="ig-countdown-wrap"
              onDoubleClick={() => {
                setHeartBurst(true);
                setTimeout(() => setHeartBurst(false), 900);
              }}
            >
              <img
                src={WEDDING_SAMPLE.photos.editorial}
                alt="Save the date"
                style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', display: 'block' }}
              />
              {heartBurst && (
                <div className="ig-heart-burst" aria-hidden="true">
                  <Heart size={64} fill="currentColor" />
                </div>
              )}
              <div className="ig-countdown-overlay ig-mono">
                <div>
                  <div style={{ fontSize: 20, fontWeight: 600 }}>{countdown.days}</div>
                  <div style={{ fontSize: 11, color: '#737373' }}>Hari</div>
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 600 }}>{countdown.hours}</div>
                  <div style={{ fontSize: 11, color: '#737373' }}>Jam</div>
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 600 }}>{countdown.minutes}</div>
                  <div style={{ fontSize: 11, color: '#737373' }}>Menit</div>
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 600 }}>{countdown.seconds}</div>
                  <div style={{ fontSize: 11, color: '#737373' }}>Detik</div>
                </div>
              </div>
            </div>
            <div style={{ padding: '12px 16px', fontSize: 13 }}>
              <p style={{ margin: '0 0 6px' }}>{WEDDING_SAMPLE.verse.textMalay}</p>
              <span style={{ fontSize: 12, color: '#737373' }}>{WEDDING_SAMPLE.verse.ref}</span>
            </div>
          </article>

          {/* Couple Intro Card */}
          <article className="ig-card" id="ig-mempelai">
            <div className="ig-card-head">
              <strong>Dua hati di balik cerita ini.</strong>
              <span style={{ color: '#737373', fontSize: 12 }}>Mempelai</span>
            </div>
            <div className="ig-couple-grid">
              <div>
                <img src={WEDDING_SAMPLE.photos.editorial} alt={WEDDING_SAMPLE.bride.fullName} />
                <div style={{ fontWeight: 600, fontSize: 14, marginTop: 10 }}>
                  {WEDDING_SAMPLE.bride.fullName}
                </div>
                <div style={{ fontSize: 12, color: '#737373', marginTop: 4 }}>
                  {WEDDING_SAMPLE.bride.parentsMalay}
                </div>
              </div>
              <div>
                <img src={WEDDING_SAMPLE.photos.monochrome} alt={WEDDING_SAMPLE.groom.fullName} />
                <div style={{ fontWeight: 600, fontSize: 14, marginTop: 10 }}>
                  {WEDDING_SAMPLE.groom.fullName}
                </div>
                <div style={{ fontSize: 12, color: '#737373', marginTop: 4 }}>
                  {WEDDING_SAMPLE.groom.parentsMalay}
                </div>
              </div>
            </div>
          </article>

          {/* Event Details */}
          <section id="ig-acara">
            {WEDDING_SAMPLE.events.slice(0, 2).map((ev) => (
              <article key={ev.id} className="ig-card">
                <div className="ig-card-head">
                  <strong>{ev.title}</strong>
                  <span style={{ color: '#737373', fontSize: 12 }}>{ev.dateMalay}</span>
                </div>
                <div style={{ padding: 16 }}>
                  <div className="ig-mono" style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>
                    {ev.time}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{ev.venue}</div>
                  <div style={{ fontSize: 12, color: '#737373', marginBottom: 14 }}>{ev.address}</div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <a
                      href={WEDDING_SAMPLE.venue.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ig-blue-btn"
                      style={{ textDecoration: 'none', width: 'auto', flex: 1 }}
                    >
                      <MapPin size={14} /> Lihat lokasi
                    </a>
                    <button
                      type="button"
                      className="ig-gray-btn"
                      onClick={() => showToast('Tanggal disimpan ke pengingat.')}
                    >
                      Simpan tanggal
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Our Story */}
          <article className="ig-card">
            <div className="ig-card-head">
              <strong>Our story</strong>
              <span style={{ color: '#737373', fontSize: 12 }}>Bab-bab favorit kami</span>
            </div>
            <div style={{ padding: 16, display: 'grid', gap: 12 }}>
              {WEDDING_SAMPLE.story.map((s, idx) => (
                <div
                  key={s.date}
                  style={{ border: '1px solid #efefef', borderRadius: 8, padding: 14 }}
                >
                  <div style={{ fontSize: 11, color: '#737373' }}>{s.chapter} · {s.date}</div>
                  <div style={{ fontWeight: 600, fontSize: 15, margin: '4px 0' }}>{s.title}</div>
                  <p style={{ fontSize: 13, color: '#555555', margin: '0 0 10px' }}>{s.summary}</p>
                  <button
                    type="button"
                    className="ig-gray-btn"
                    style={{ fontSize: 12, padding: '6px 12px' }}
                    onClick={() => setStoryIndex(idx)}
                  >
                    Lihat sorotan
                  </button>
                </div>
              ))}
            </div>
          </article>

          {/* Tanda Kasih */}
          <article className="ig-card" id="ig-gift">
            <div className="ig-card-head">
              <strong>Tanda kasih</strong>
              <span style={{ color: '#737373', fontSize: 12 }}>Amplop digital</span>
            </div>
            <div style={{ padding: 16, display: 'grid', gap: 12 }}>
              {WEDDING_SAMPLE.gifts.map((g) => (
                <div
                  key={g.accountNumber}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    border: '1px solid #dbdbdb',
                    borderRadius: 8,
                    padding: 14,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{g.bank}</div>
                    <div className="ig-mono" style={{ fontSize: 15, margin: '2px 0' }}>
                      {g.accountNumber}
                    </div>
                    <div style={{ fontSize: 12, color: '#737373' }}>a.n. {g.accountName}</div>
                  </div>
                  <button
                    type="button"
                    className="ig-gray-btn"
                    onClick={() => {
                      navigator.clipboard?.writeText(g.accountNumber);
                      showToast('Nomor rekening tersalin.');
                    }}
                  >
                    <Copy size={13} /> Salin
                  </button>
                </div>
              ))}
            </div>
          </article>

          {/* RSVP & Wishes */}
          <article className="ig-card" id="ig-rsvp">
            <div className="ig-card-head">
              <strong>Konfirmasi kehadiran</strong>
              <span style={{ color: '#737373', fontSize: 12 }}>{wishes.length} ucapan</span>
            </div>
            <form onSubmit={handleRsvp} style={{ padding: 16, display: 'grid', gap: 10 }}>
              <input
                placeholder="Nama kamu"
                value={rsvp.name}
                onChange={(e) => setRsvp({ ...rsvp, name: e.target.value })}
                style={{ padding: 10, border: '1px solid #dbdbdb', borderRadius: 6, fontSize: 13 }}
                required
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <select
                  value={rsvp.attendance}
                  onChange={(e) => setRsvp({ ...rsvp, attendance: e.target.value })}
                  style={{ padding: 10, border: '1px solid #dbdbdb', borderRadius: 6, fontSize: 13 }}
                >
                  <option>Hadir</option>
                  <option>Masih ragu</option>
                  <option>Tidak hadir</option>
                </select>
                <select
                  value={rsvp.event}
                  onChange={(e) => setRsvp({ ...rsvp, event: e.target.value })}
                  style={{ padding: 10, border: '1px solid #dbdbdb', borderRadius: 6, fontSize: 13 }}
                >
                  <option>Semua acara</option>
                  <option>Akad Nikah</option>
                  <option>Resepsi</option>
                </select>
              </div>
              <textarea
                rows={3}
                placeholder="Ucapan & doa untuk Afifah & Haziq"
                value={rsvp.message}
                onChange={(e) => setRsvp({ ...rsvp, message: e.target.value })}
                style={{ padding: 10, border: '1px solid #dbdbdb', borderRadius: 6, fontSize: 13 }}
                required
              />
              <button type="submit" className="ig-blue-btn">
                Kirim konfirmasi &amp; doa
              </button>
            </form>

            <div style={{ borderTop: '1px solid #efefef', padding: '12px 16px' }}>
              {wishes.map((w) => (
                <div key={w.id} style={{ padding: '10px 0', borderBottom: '1px solid #f4f4f4' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <strong>{w.name}</strong>
                    <span style={{ color: '#0095f6', fontSize: 11 }}>{w.attendance}</span>
                  </div>
                  <p style={{ fontSize: 13, margin: '4px 0', color: '#262626' }}>{w.message}</p>
                  <span style={{ fontSize: 11, color: '#8e8e8e' }}>{w.time}</span>
                </div>
              ))}
            </div>
          </article>
        </main>

        {/* Right Sticky Sidebar */}
        <aside className="ig-right-rail">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
            <img
              src={WEDDING_SAMPLE.photos.garden}
              alt="Afifah & Haziq"
              className="ig-avatar-rail"
            />
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{WEDDING_SAMPLE.igHandle}</div>
              <div style={{ fontSize: 12, color: '#737373' }}>
                {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid #efefef', paddingTop: 14, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#737373', letterSpacing: '0.08em' }}>
              UNDANGAN UNTUK
            </div>
            <div style={{ fontWeight: 600, fontSize: 15, margin: '6px 0' }}>{guestName}</div>
            <div style={{ fontSize: 12, color: '#737373', marginBottom: 14 }}>
              {WEDDING_SAMPLE.dateFormattedMalay}
            </div>
            <a href="#ig-rsvp" className="ig-blue-btn" style={{ textDecoration: 'none' }}>
              Konfirmasi kehadiran
            </a>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="ig-mobile-bar" aria-label="Mobile navigation">
        <a href="#ig-profil" style={{ color: '#262626' }}><Home size={22} /></a>
        <a href="#ig-acara" style={{ color: '#262626' }}><Calendar size={22} /></a>
        <a href="#ig-galeri" style={{ color: '#262626' }}><Grid size={22} /></a>
        <a href="#ig-rsvp" style={{ color: '#262626' }}><Heart size={22} /></a>
        <Link to="/templates" style={{ color: '#0095f6' }}><ArrowLeft size={22} /></Link>
      </nav>

      {/* Story Highlights Viewer Modal */}
      {storyIndex !== null && (
        <div
          className="ig-story-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Story highlight viewer"
          onClick={() => setStoryIndex(null)}
        >
          <div className="ig-story-frame" onClick={(e) => e.stopPropagation()}>
            <div className="ig-story-bars">
              {HIGHLIGHTS.map((_, i) => (
                <div key={i} className={`ig-story-bar ${i < storyIndex ? 'done' : ''}`}>
                  {i === storyIndex && <div key={storyIndex} className="ig-story-bar-fill" />}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStoryIndex(null)}
              style={{
                position: 'absolute',
                top: 22,
                right: 14,
                zIndex: 6,
                background: 'rgba(0, 0, 0, 0.55)',
                borderRadius: '50%',
                padding: 5,
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center',
              }}
              aria-label="Close story"
            >
              <X size={18} />
            </button>
            <img
              src={HIGHLIGHTS[storyIndex].img}
              alt={HIGHLIGHTS[storyIndex].label}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '40px 18px 22px',
                background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
              }}
            >
              <div style={{ fontWeight: 600, fontSize: 15 }}>{HIGHLIGHTS[storyIndex].label}</div>
              <div style={{ fontSize: 13, opacity: 0.9 }}>{HIGHLIGHTS[storyIndex].caption}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
                <button
                  type="button"
                  className="ig-gray-btn"
                  onClick={() =>
                    setStoryIndex((i) => (i - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length)
                  }
                >
                  <ChevronLeft size={14} /> Sebelumnya
                </button>
                <button
                  type="button"
                  className="ig-gray-btn"
                  onClick={() => setStoryIndex((i) => (i + 1) % HIGHLIGHTS.length)}
                >
                  Berikutnya <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {lightboxIdx !== null && (
        <div className="ig-story-modal" onClick={() => setLightboxIdx(null)}>
          <div style={{ maxWidth: 480, width: '100%', textAlign: 'center', color: '#ffffff' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
              <span>{lightboxIdx + 1} / {GALLERY_POSTS.length}</span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer' }}
              >
                Tutup
              </button>
            </div>
            <img
              src={GALLERY_POSTS[lightboxIdx].src}
              alt={GALLERY_POSTS[lightboxIdx].caption}
              style={{ width: '100%', maxHeight: '72dvh', objectFit: 'contain' }}
            />
            <p style={{ fontSize: 13, marginTop: 10 }}>{GALLERY_POSTS[lightboxIdx].caption}</p>
          </div>
        </div>
      )}

      {toast && <div className="ig-toast">{toast}</div>}
    </div>
  );
}
