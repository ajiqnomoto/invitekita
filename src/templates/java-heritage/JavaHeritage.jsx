import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailOpen, MapPin, Copy, Check, Music, Pause, QrCode, ArrowLeft, Heart, X } from 'lucide-react';
import { WEDDING_SAMPLE } from '../../data/weddingData';
import { useCountdown, useGuestName, useWebAudioMusic } from '../../hooks/useWeddingHelpers';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './JavaHeritage.css';

export default function JavaHeritage() {
  const guestName = useGuestName('Nama Tamu');
  const countdown = useCountdown(WEDDING_SAMPLE.dateISO);
  const { playing, setPlaying, toggle: toggleMusic } = useWebAudioMusic();

  const [opened, setOpened] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const [qrOpen, setQrOpen] = useState(false);
  const [wishes, setWishes] = useState(WEDDING_SAMPLE.initialWishes);
  const [form, setForm] = useState({ name: '', attendance: 'Hadir', message: '' });

  useScrollReveal([opened]);

  const handleOpen = () => {
    setOpened(true);
    setPlaying(true);
  };

  const copyNum = (num) => {
    navigator.clipboard?.writeText(num);
    setCopiedKey(num);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const handleWish = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setWishes((p) => [
      { id: Date.now(), name: form.name.trim(), attendance: form.attendance, message: form.message.trim(), time: 'Just now', likes: 0 },
      ...p,
    ]);
    setForm({ name: '', attendance: 'Hadir', message: '' });
  };

  return (
    <div className="jh-page">
      <Link to="/templates" className="jh-back-pill">
        <ArrowLeft size={13} /> Templates
      </Link>

      {/* Desktop Left Showcase Stage */}
      <aside className="jh-stage" style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.venue})` }}>
        <div className="jh-crest">A &amp; H</div>
        <p style={{ fontSize: 12, letterSpacing: '0.24em', color: '#fdd79a', margin: '0 0 8px' }}>
          THE WEDDING OF
        </p>
        <h2 className="jh-serif" style={{ fontSize: 54, fontWeight: 500, margin: '0 0 10px', color: '#ffffff' }}>
          {WEDDING_SAMPLE.bride.shortName.toUpperCase()} &amp; {WEDDING_SAMPLE.groom.shortName.toUpperCase()}
        </h2>
        <p style={{ fontSize: 14, letterSpacing: '0.22em', color: '#dcac61', margin: 0 }}>
          {WEDDING_SAMPLE.dateNumeric} · {WEDDING_SAMPLE.venue.name}
        </p>
      </aside>

      {/* Cover Overlay on Right Column */}
      <div className={`jh-cover ${opened ? 'is-open' : ''}`} style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.monochrome})` }}>
        <div>
          <p style={{ fontSize: 12, letterSpacing: '0.2em', color: '#fdd79a', margin: '0 0 8px' }}>THE WEDDING OF</p>
          <h1 className="jh-script" style={{ fontSize: 48, margin: '0 0 6px', fontWeight: 400 }}>
            {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
          </h1>
          <p style={{ fontSize: 12, color: '#dcac61', margin: 0 }}>{WEDDING_SAMPLE.hashtag}</p>
        </div>

        <div>
          <p style={{ fontSize: 12, opacity: 0.85, margin: '0 0 4px' }}>Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p className="jh-serif" style={{ fontSize: 28, margin: '0 0 16px' }}>{guestName}</p>
          <button type="button" className="jh-gold-btn" onClick={handleOpen}>
            <MailOpen size={15} /> Buka Undangan
          </button>
          <p style={{ fontSize: 11, opacity: 0.65, marginTop: 12 }}>
            *Mohon maaf apabila ada kesalahan penulisan nama/gelar
          </p>
        </div>
      </div>

      {/* Right Scrollable Column */}
      <main className="jh-col">
        <section className="jh-section" style={{ textAlign: 'center' }} data-reveal>
          <div className="jh-crest">A &amp; H</div>
          <h2 className="jh-script" style={{ fontSize: 42, color: '#fdd79a', margin: '0 0 6px' }}>
            {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
          </h2>
          <p style={{ fontSize: 13, letterSpacing: '0.16em', color: '#dcac61', margin: 0 }}>
            {WEDDING_SAMPLE.dateFormattedMalay}
          </p>
        </section>

        {/* Parchment Ayat Card */}
        <section className="jh-section" data-reveal>
          <div className="jh-parchment">
            <p style={{ fontSize: 13, lineHeight: 1.7, margin: '0 0 10px' }}>{WEDDING_SAMPLE.verse.textMalay}</p>
            <strong style={{ fontSize: 12, color: '#a6782f' }}>{WEDDING_SAMPLE.verse.ref}</strong>
          </div>
        </section>

        {/* Couple */}
        <section className="jh-section" style={{ textAlign: 'center' }} data-reveal>
          <h3 className="jh-script" style={{ fontSize: 36, color: '#fdd79a', margin: '0 0 20px' }}>
            We Are Getting Married
          </h3>
          {[
            { person: WEDDING_SAMPLE.bride, img: WEDDING_SAMPLE.photos.editorial },
            { person: WEDDING_SAMPLE.groom, img: WEDDING_SAMPLE.photos.monochrome },
          ].map(({ person, img }) => (
            <div key={person.fullName} style={{ marginBottom: 28 }}>
              <img
                src={img}
                alt={person.fullName}
                style={{ width: 190, height: 240, objectFit: 'cover', borderRadius: 100, border: '2px solid #dcac61', marginBottom: 12 }}
              />
              <h4 className="jh-serif" style={{ fontSize: 24, margin: '0 0 4px', color: '#fdd79a' }}>{person.fullName}</h4>
              <p style={{ fontSize: 12, color: '#d4d4d4', margin: 0 }}>{person.parentsMalay}</p>
            </div>
          ))}
        </section>

        {/* Countdown */}
        <section className="jh-section" style={{ textAlign: 'center' }} data-reveal>
          <h3 className="jh-serif" style={{ fontSize: 28, color: '#fdd79a', margin: '0 0 4px' }}>Save The Date</h3>
          <p style={{ fontSize: 12, color: '#d4d4d4', margin: 0 }}>{WEDDING_SAMPLE.venue.name}</p>
          <div className="jh-cd-grid">
            {[
              ['Days', countdown.days],
              ['Hours', countdown.hours],
              ['Minutes', countdown.minutes],
              ['Seconds', countdown.seconds],
            ].map(([lbl, val]) => (
              <div key={lbl} className="jh-cd-box">
                <div className="jh-serif" style={{ fontSize: 26, color: '#fdd79a' }}>{val}</div>
                <div style={{ fontSize: 10, color: '#d4d4d4' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Arch Event Cards */}
        <section className="jh-section" data-reveal>
          {WEDDING_SAMPLE.events.map((ev) => (
            <div key={ev.id} className="jh-arch-card">
              <div style={{ fontSize: 11, letterSpacing: '0.18em', color: '#dcac61', marginBottom: 6 }}>✦</div>
              <h3 className="jh-script" style={{ fontSize: 34, color: '#fdd79a', margin: '0 0 8px' }}>{ev.title}</h3>
              <p style={{ fontSize: 13, fontWeight: 600, margin: '0 0 4px' }}>{ev.dateMalay}</p>
              <p style={{ fontSize: 12, color: '#d4d4d4', margin: '0 0 10px' }}>{ev.time}</p>
              <p style={{ fontSize: 12, color: '#fdd79a', margin: '0 0 14px' }}>{ev.venue}</p>
              <a href={WEDDING_SAMPLE.venue.mapsUrl} target="_blank" rel="noreferrer" className="jh-gold-btn" style={{ fontSize: 12, padding: '8px 18px' }}>
                <MapPin size={13} /> Google Maps
              </a>
            </div>
          ))}
        </section>

        {/* Dress Code */}
        <section className="jh-section" style={{ textAlign: 'center' }} data-reveal>
          <h3 className="jh-serif" style={{ fontSize: 26, color: '#fdd79a', margin: '0 0 8px' }}>Dress Code</h3>
          <div className="jh-swatches">
            <span className="jh-swatch" style={{ background: '#1C1510' }} />
            <span className="jh-swatch" style={{ background: '#DCAC61' }} />
            <span className="jh-swatch" style={{ background: '#FAFAE1' }} />
          </div>
        </section>

        {/* Wedding Gift ATM Cards */}
        <section className="jh-section" style={{ textAlign: 'center' }} data-reveal>
          <h3 className="jh-script" style={{ fontSize: 36, color: '#fdd79a', margin: '0 0 8px' }}>Wedding Gift</h3>
          <p style={{ fontSize: 12, color: '#d4d4d4', margin: '0 0 16px' }}>
            Tanda kasih untuk kedua mempelai
          </p>
          <button type="button" className="jh-gold-btn" onClick={() => setGiftOpen((v) => !v)}>
            {giftOpen ? 'SEMBUNYIKAN' : 'KLIK DI SINI'}
          </button>

          {giftOpen && WEDDING_SAMPLE.gifts.map((g) => (
            <div key={g.accountNumber} className="jh-atm-card">
              <div className="jh-emv-chip" />
              <div style={{ fontWeight: 700, fontSize: 14 }}>{g.bank}</div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 16, margin: '6px 0' }}>{g.accountNumber}</div>
              <div style={{ fontSize: 12, color: '#545454', marginBottom: 10 }}>a.n. {g.accountName}</div>
              <button
                type="button"
                onClick={() => copyNum(g.accountNumber)}
                style={{ background: '#1c1510', color: '#ffffff', border: 'none', padding: '7px 14px', borderRadius: 6, fontSize: 12, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                {copiedKey === g.accountNumber ? <><Check size={13} /> Tersalin</> : <><Copy size={13} /> Copy</>}
              </button>
            </div>
          ))}
        </section>

        {/* RSVP & Wishes */}
        <section className="jh-section" data-reveal>
          <h3 className="jh-script" style={{ fontSize: 36, color: '#fdd79a', textAlign: 'center', margin: '0 0 16px' }}>
            RSVP &amp; Wishes
          </h3>
          <form onSubmit={handleWish}>
            <input className="jh-input" placeholder="Nama" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <select className="jh-input" value={form.attendance} onChange={(e) => setForm({ ...form, attendance: e.target.value })}>
              <option>Hadir</option>
              <option>Masih Ragu</option>
              <option>Tidak Hadir</option>
            </select>
            <textarea className="jh-textarea" rows={3} placeholder="Tulis Ucapan" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            <button type="submit" className="jh-gold-btn" style={{ width: '100%' }}>Kirim</button>
          </form>

          <div style={{ marginTop: 18 }}>
            {wishes.map((w) => (
              <div key={w.id} style={{ padding: '12px 0', borderBottom: '1px solid rgba(220,172,97,0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <strong style={{ color: '#fdd79a' }}>{w.name}</strong>
                  <span style={{ fontSize: 11, color: '#dcac61' }}>{w.attendance}</span>
                </div>
                <p style={{ fontSize: 12, color: '#e5e5e5', margin: '4px 0' }}>{w.message}</p>
                <div style={{ fontSize: 11, color: '#a3a3a3', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{w.time}</span>
                  <span><Heart size={11} style={{ verticalAlign: 'middle' }} /> {w.likes}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer style={{ padding: '28px 24px', textAlign: 'center', fontSize: 11, color: '#dcac61' }}>
          {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName} · Java Heritage · InviteKita
        </footer>
      </main>

      {opened && (
        <div className="jh-fabs">
          <button type="button" className={`jh-fab ${playing ? 'is-spinning' : ''}`} onClick={toggleMusic} aria-label="Toggle music">
            {playing ? <Pause size={16} /> : <Music size={16} />}
          </button>
          <button type="button" className="jh-fab" onClick={() => setQrOpen(true)} aria-label="QR Check-in">
            <QrCode size={16} />
          </button>
        </div>
      )}

      {qrOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'rgba(0,0,0,0.75)', display: 'grid', placeItems: 'center', padding: 20 }} onClick={() => setQrOpen(false)}>
          <div style={{ background: '#1c1510', border: '1px solid #dcac61', padding: 24, textAlign: 'center', maxWidth: 320, width: '100%', position: 'relative' }} onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setQrOpen(false)} style={{ position: 'absolute', top: 10, right: 10, background: 'none', border: 'none', color: '#fdd79a', cursor: 'pointer' }}><X size={18} /></button>
            <p style={{ fontSize: 12, color: '#dcac61', margin: '0 0 6px' }}>VIP Guest Pass</p>
            <h4 className="jh-serif" style={{ fontSize: 26, margin: '0 0 14px' }}>{guestName}</h4>
            <QrCode size={110} color="#fdd79a" />
            <p style={{ fontSize: 12, color: '#d4d4d4', marginTop: 12 }}>{WEDDING_SAMPLE.dateNumeric} · {WEDDING_SAMPLE.venue.name}</p>
          </div>
        </div>
      )}
    </div>
  );
}
