import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MailOpen,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Heart,
  Music,
  Pause,
  QrCode,
  X,
  ArrowLeft,
} from 'lucide-react';
import { WEDDING_SAMPLE } from '../../data/weddingData';
import { useCountdown, useGuestName, useWebAudioMusic } from '../../hooks/useWeddingHelpers';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Luxury02.css';

const CAROUSEL_IMAGES = [
  WEDDING_SAMPLE.photos.editorial,
  WEDDING_SAMPLE.photos.garden,
  WEDDING_SAMPLE.photos.monochrome,
];

export default function Luxury02() {
  const guestName = useGuestName('Nama Tamu');
  const countdown = useCountdown(WEDDING_SAMPLE.dateISO);
  const { playing, setPlaying, toggle: toggleMusic } = useWebAudioMusic();

  const [opened, setOpened] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const [qrOpen, setQrOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);

  const [wishes, setWishes] = useState(WEDDING_SAMPLE.initialWishes);
  const [likedIds, setLikedIds] = useState([]);
  const [form, setForm] = useState({ name: '', attendance: 'Hadir', message: '', sticker: '' });

  useScrollReveal([opened]);

  useEffect(() => {
    if (!opened) return;
    const id = setInterval(() => {
      setSlideIdx((i) => (i + 1) % CAROUSEL_IMAGES.length);
    }, 4500);
    return () => clearInterval(id);
  }, [opened]);

  const handleOpen = () => {
    setOpened(true);
    setPlaying(true);
  };

  const copyText = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const handleWishSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setWishes((prev) => [
      {
        id: Date.now(),
        name: form.name.trim(),
        attendance: form.attendance,
        message: form.message.trim(),
        time: 'Just now',
        likes: 0,
      },
      ...prev,
    ]);
    setForm({ name: '', attendance: 'Hadir', message: '' });
  };

  const toggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="lux-page">
      <Link to="/templates" className="lux-back-pill">
        <ArrowLeft size={14} /> Templates
      </Link>

      {/* Cover / Splash Screen */}
      <div className={`lux-cover ${opened ? 'is-open' : ''}`}>
        <div
          className="lux-cover-inner"
          style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.editorial})` }}
        >
          <div>
            <p className="lux-cover-kicker">The Wedding of</p>
            <h1 className="lux-cover-names">
              {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
            </h1>
            <p className="lux-cover-tag">{WEDDING_SAMPLE.hashtag}</p>
          </div>

          <div>
            <p className="lux-guest-label">Kepada Yth. Bapak/Ibu/Saudara/i</p>
            <p className="lux-guest-name">{guestName}</p>
            <button type="button" className="lux-open-btn" onClick={handleOpen}>
              <MailOpen size={15} />
              Buka Undangan
            </button>
            <p className="lux-disclaimer">
              *Mohon maaf apabila ada kesalahan penulisan nama/gelar
            </p>
          </div>
        </div>
      </div>

      {/* Main Centered Mobile Frame */}
      <main className="lux-frame">
        {/* Hero */}
        <header
          className="lux-hero"
          style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.editorial})` }}
        >
          <p className="lux-cover-kicker">The Wedding of</p>
          <h2 className="lux-cover-names">
            {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
          </h2>
          <p style={{ fontSize: 13, opacity: 0.9 }}>{WEDDING_SAMPLE.dateFormattedMalay}</p>
        </header>

        {/* Save The Date Countdown */}
        <section className="lux-section" data-reveal>
          <h3 className="lux-section-title">Save The Date</h3>
          <p className="lux-section-sub">{WEDDING_SAMPLE.venue.name}</p>
          <div className="lux-countdown">
            <div className="lux-cd-box">
              <div className="lux-cd-num">{countdown.days}</div>
              <div className="lux-cd-lbl">Days</div>
            </div>
            <div className="lux-cd-box">
              <div className="lux-cd-num">{countdown.hours}</div>
              <div className="lux-cd-lbl">Hours</div>
            </div>
            <div className="lux-cd-box">
              <div className="lux-cd-num">{countdown.minutes}</div>
              <div className="lux-cd-lbl">Minutes</div>
            </div>
            <div className="lux-cd-box">
              <div className="lux-cd-num">{countdown.seconds}</div>
              <div className="lux-cd-lbl">Seconds</div>
            </div>
          </div>
        </section>

        {/* Quote & Carousel */}
        <section className="lux-section lux-section--dark" data-reveal>
          <h3 className="lux-section-title">We Found Love</h3>
          <div className="lux-carousel">
            <img src={CAROUSEL_IMAGES[slideIdx]} alt="Afifah and Haziq portrait" />
            <button
              type="button"
              className="lux-carousel-nav lux-carousel-nav--prev"
              aria-label="Previous photo"
              onClick={() =>
                setSlideIdx((i) => (i - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length)
              }
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="lux-carousel-nav lux-carousel-nav--next"
              aria-label="Next photo"
              onClick={() => setSlideIdx((i) => (i + 1) % CAROUSEL_IMAGES.length)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.65, textAlign: 'center', opacity: 0.9 }}>
            {WEDDING_SAMPLE.verse.textMalay}
          </p>
          <p style={{ fontSize: 12, textAlign: 'center', marginTop: 10, color: '#ffd798' }}>
            {WEDDING_SAMPLE.verse.ref}
          </p>
        </section>

        {/* Couple Intro */}
        <section className="lux-section" data-reveal>
          <h3 className="lux-section-title">Mempelai</h3>
          <p className="lux-section-sub">Assalamu&apos;alaikum Warahmatullahi Wabarakatuh</p>

          <div className="lux-couple-card">
            <img
              src={WEDDING_SAMPLE.photos.editorial}
              alt={WEDDING_SAMPLE.bride.fullName}
              className="lux-couple-photo"
            />
            <h4 className="lux-serif" style={{ fontSize: 24, margin: '0 0 4px' }}>
              {WEDDING_SAMPLE.bride.fullName}
            </h4>
            <p style={{ fontSize: 13, color: '#666666', margin: 0 }}>
              {WEDDING_SAMPLE.bride.parentsMalay}
            </p>
          </div>

          <div className="lux-couple-card">
            <img
              src={WEDDING_SAMPLE.photos.monochrome}
              alt={WEDDING_SAMPLE.groom.fullName}
              className="lux-couple-photo"
            />
            <h4 className="lux-serif" style={{ fontSize: 24, margin: '0 0 4px' }}>
              {WEDDING_SAMPLE.groom.fullName}
            </h4>
            <p style={{ fontSize: 13, color: '#666666', margin: 0 }}>
              {WEDDING_SAMPLE.groom.parentsMalay}
            </p>
          </div>
        </section>

        {/* Wedding Events */}
        <section className="lux-section" style={{ background: '#f8f8f8' }} data-reveal>
          <h3 className="lux-section-title">Wedding Event</h3>
          <p className="lux-section-sub">{WEDDING_SAMPLE.dateFormatted}</p>

          {WEDDING_SAMPLE.events.map((ev) => (
            <div key={ev.id} className="lux-event-card">
              <div className="lux-event-card-head">{ev.title}</div>
              <p style={{ fontWeight: 600, fontSize: 14, margin: '0 0 4px' }}>{ev.dateMalay}</p>
              <p style={{ fontSize: 13, color: '#545454', margin: '0 0 8px' }}>{ev.time}</p>
              <p style={{ fontSize: 13, fontWeight: 500, margin: '0 0 4px' }}>{ev.venue}</p>
              <p style={{ fontSize: 12, color: '#666666', margin: 0 }}>{ev.address}</p>
              <a
                href={WEDDING_SAMPLE.venue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="lux-map-btn"
              >
                <MapPin size={13} /> Google Maps
              </a>
            </div>
          ))}
        </section>

        {/* Dress Code */}
        <section className="lux-section" style={{ textAlign: 'center' }}>
          <h3 className="lux-section-title">Dress Code</h3>
          <p className="lux-section-sub">
            Dengan hormat, kami mengundang Anda untuk mengenakan warna pilihan ini di hari pernikahan
            kami.
          </p>
          <div className="lux-swatches">
            <span className="lux-swatch" style={{ background: '#F5F2EB' }} title="Ivory" />
            <span className="lux-swatch" style={{ background: '#2C3333' }} title="Charcoal" />
            <span className="lux-swatch" style={{ background: '#DCAC61' }} title="Warm Gold" />
          </div>
          <p className="lux-serif" style={{ fontSize: 18, fontStyle: 'italic', color: '#545454' }}>
            &ldquo;Marriage is not about age; it&apos;s about finding the right person.&rdquo;
          </p>
        </section>

        {/* Love Story */}
        <section className="lux-section">
          <h3 className="lux-section-title">Best Moment</h3>
          <p className="lux-section-sub">Our Journey Together</p>
          <div style={{ marginTop: 16 }}>
            {WEDDING_SAMPLE.story.map((item) => (
              <div key={item.date} className="lux-timeline-item">
                <div style={{ fontSize: 11, color: '#666666', marginBottom: 2 }}>{item.date}</div>
                <div className="lux-serif" style={{ fontSize: 20, fontWeight: 600 }}>
                  {item.title}
                </div>
                <p style={{ fontSize: 13, color: '#545454', margin: '4px 0 0', lineHeight: 1.55 }}>
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section className="lux-section">
          <h3 className="lux-section-title">Best Gallery</h3>
          <p className="lux-section-sub">{WEDDING_SAMPLE.hashtag}</p>
          <div className="lux-gallery-grid">
            {[
              WEDDING_SAMPLE.photos.editorial,
              WEDDING_SAMPLE.photos.garden,
              WEDDING_SAMPLE.photos.monochrome,
              WEDDING_SAMPLE.photos.venue,
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Gallery ${i + 1}`}
                onClick={() => setLightboxImg(src)}
              />
            ))}
          </div>
        </section>

        {/* Wedding Gift */}
        <section className="lux-section" data-reveal>
          <div className="lux-gift-box">
            <h3 className="lux-section-title">Wedding Gift</h3>
            <p className="lux-section-sub" style={{ marginBottom: 18 }}>
              Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
            </p>
            <button
              type="button"
              className="lux-btn-dark"
              onClick={() => setGiftOpen((o) => !o)}
            >
              {giftOpen ? 'SEMBUNYIKAN' : 'KLIK DI SINI'}
            </button>

            <div className={`lux-gift-drawer ${giftOpen ? 'is-open' : ''}`}>
              <div className="lux-gift-drawer-inner">
                {WEDDING_SAMPLE.gifts.map((g) => (
                  <div key={g.accountNumber} className="lux-bank-card">
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{g.bank}</div>
                    <div style={{ fontSize: 15, margin: '4px 0', fontFamily: 'DM Mono, monospace' }}>
                      {g.accountNumber}
                    </div>
                    <div style={{ fontSize: 12, color: '#666666', marginBottom: 10 }}>
                      a.n. {g.accountName}
                    </div>
                    <button
                      type="button"
                      className="lux-btn-outline"
                      onClick={() => copyText(g.accountNumber, g.accountNumber)}
                    >
                      {copiedKey === g.accountNumber ? (
                        <>
                          <Check size={13} /> Tersalin
                        </>
                      ) : (
                        <>
                          <Copy size={13} /> Copy
                        </>
                      )}
                    </button>
                  </div>
                ))}

                <div className="lux-bank-card">
                  <div style={{ fontWeight: 600, fontSize: 13 }}>SEND GIFT</div>
                  <p style={{ fontSize: 12, color: '#545454', margin: '6px 0 10px' }}>
                    {WEDDING_SAMPLE.venue.fullName}, {WEDDING_SAMPLE.venue.address}
                  </p>
                  <button
                    type="button"
                    className="lux-btn-outline"
                    onClick={() => copyText('address', WEDDING_SAMPLE.venue.address)}
                  >
                    {copiedKey === 'address' ? (
                      <>
                        <Check size={13} /> Tersalin
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Copy Address
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RSVP & Wishes */}
        <section className="lux-section">
          <h3 className="lux-section-title">RSVP &amp; Wishes</h3>
          <p className="lux-section-sub">
            Ucapan Selamat, Doa &amp; Konfirmasi Kehadiran · {wishes.length} Ucapan
          </p>

          <form onSubmit={handleWishSubmit}>
            <input
              className="lux-input"
              placeholder="Nama Lengkap"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <div className="lux-radio-group">
              {['Hadir', 'Masih Ragu', 'Tidak Hadir'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`lux-radio-pill ${form.attendance === opt ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, attendance: opt })}
                >
                  {opt}
                </button>
              ))}
            </div>
            <textarea
              className="lux-textarea"
              rows={3}
              placeholder="Tulis Ucapan & Doa Terbaikmu"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <button type="submit" className="lux-btn-dark" style={{ width: '100%' }}>
              Kirim
            </button>
          </form>

          <div style={{ marginTop: 20 }}>
            {wishes.map((w) => {
              const liked = likedIds.includes(w.id);
              return (
                <div key={w.id} className="lux-wish-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <strong>{w.name}</strong>
                    <span style={{ color: '#666666', fontSize: 11 }}>{w.attendance}</span>
                  </div>
                  <p style={{ fontSize: 13, margin: '6px 0 8px', lineHeight: 1.5 }}>{w.message}</p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: 11,
                      color: '#777777',
                    }}
                  >
                    <span>{w.time}</span>
                    <button
                      type="button"
                      onClick={() => toggleLike(w.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        cursor: 'pointer',
                        color: liked ? '#b91c1c' : '#545454',
                        fontSize: 12,
                      }}
                    >
                      <Heart size={13} fill={liked ? 'currentColor' : 'none'} />
                      {w.likes + (liked ? 1 : 0)}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="lux-section lux-section--dark" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 12, opacity: 0.78, margin: '0 0 8px' }}>Terima kasih atas doa &amp; kehadirannya</p>
          <p className="lux-serif" style={{ fontSize: 30, margin: '0 0 12px' }}>
            {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
          </p>
          <p style={{ fontSize: 11, opacity: 0.6, margin: 0 }}>
            Luxury 02 · InviteKita Digital Invitation
          </p>
        </footer>
      </main>

      {/* Floating Controls */}
      {opened && (
        <div className="lux-floating-controls">
          <button
            type="button"
            className={`lux-fab ${playing ? 'is-spinning' : ''}`}
            aria-label={playing ? 'Pause music' : 'Play music'}
            onClick={toggleMusic}
          >
            {playing ? <Pause size={16} /> : <Music size={16} />}
          </button>
          <button
            type="button"
            className="lux-fab"
            aria-label="Guest QR Check-In"
            onClick={() => setQrOpen(true)}
          >
            <QrCode size={16} />
          </button>
        </div>
      )}

      {/* QR Check-In Modal */}
      {qrOpen && (
        <div className="lux-modal-backdrop" onClick={() => setQrOpen(false)}>
          <div className="lux-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <p style={{ fontSize: 12, color: '#666666', margin: '0 0 4px' }}>E-Invitation Pass</p>
            <h4 className="lux-serif" style={{ fontSize: 26, margin: '0 0 14px' }}>
              {guestName}
            </h4>
            <div
              style={{
                width: 150,
                height: 150,
                margin: '0 auto 14px',
                border: '1px solid #2c3333',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <QrCode size={110} strokeWidth={1.3} />
            </div>
            <p style={{ fontSize: 12, color: '#545454', margin: 0 }}>
              {WEDDING_SAMPLE.dateNumeric} · {WEDDING_SAMPLE.venue.name}
            </p>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxImg && (
        <div className="lux-modal-backdrop" onClick={() => setLightboxImg(null)}>
          <img
            src={lightboxImg}
            alt="Gallery preview"
            style={{ maxWidth: '90vw', maxHeight: '85dvh', objectFit: 'contain' }}
          />
        </div>
      )}
    </div>
  );
}
