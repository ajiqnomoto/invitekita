import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailOpen, MapPin, Copy, Check, ArrowLeft, Music, Pause } from 'lucide-react';
import { WEDDING_SAMPLE } from '../../data/weddingData';
import { useCountdown, useGuestName, useWebAudioMusic } from '../../hooks/useWeddingHelpers';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Luxury03.css';

export default function Luxury03() {
  const guestName = useGuestName('Nama Tamu');
  const countdown = useCountdown(WEDDING_SAMPLE.dateISO);
  const { playing, setPlaying, toggle: toggleMusic } = useWebAudioMusic();

  const [opened, setOpened] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [copied, setCopied] = useState('');
  const [wishes, setWishes] = useState(WEDDING_SAMPLE.initialWishes);
  const [form, setForm] = useState({ name: '', attendance: 'Hadir', message: '' });

  useScrollReveal([opened]);

  const handleOpen = () => {
    setOpened(true);
    setPlaying(true);
  };

  const handleWish = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setWishes((p) => [{ id: Date.now(), name: form.name.trim(), attendance: form.attendance, message: form.message.trim(), time: 'Just now' }, ...p]);
    setForm({ name: '', attendance: 'Hadir', message: '' });
  };

  return (
    <div className="lux3-page">
      <Link to="/templates" className="lux3-back-pill">
        <ArrowLeft size={13} /> Templates
      </Link>

      {/* Cover */}
      <div className={`lux3-cover ${opened ? 'is-open' : ''}`}>
        <div className="lux3-cover-inner" style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.garden})` }}>
          <h1 className="lux3-script" style={{ fontSize: 52, margin: '0 0 6px', fontWeight: 400 }}>
            {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
          </h1>
          <p style={{ fontSize: 12, letterSpacing: '0.12em', margin: '0 0 22px' }}>{WEDDING_SAMPLE.hashtag}</p>
          <p style={{ fontSize: 12, opacity: 0.9, margin: '0 0 4px' }}>Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p className="lux3-serif" style={{ fontSize: 24, margin: '0 0 18px' }}>{guestName}</p>
          <div>
            <button
              type="button"
              onClick={handleOpen}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '11px 26px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.75)',
                background: 'rgba(255,255,255,0.16)',
                color: '#ffffff',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              <MailOpen size={15} /> Buka Undangan
            </button>
          </div>
        </div>
      </div>

      <main className="lux3-col">
        {/* Hero */}
        <header className="lux3-hero" style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.editorial})` }}>
          <p style={{ fontSize: 12, letterSpacing: '0.18em', margin: '0 0 6px' }}>THE WEDDING OF</p>
          <h2 className="lux3-script" style={{ fontSize: 50, margin: '0 0 4px', fontWeight: 400 }}>
            {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
          </h2>
          <div className="lux3-glass-cd">
            {[
              ['Days', countdown.days],
              ['Hours', countdown.hours],
              ['Minutes', countdown.minutes],
              ['Seconds', countdown.seconds],
            ].map(([l, v]) => (
              <div key={l} className="lux3-glass-tile">
                <div className="lux3-serif" style={{ fontSize: 24 }}>{v}</div>
                <div style={{ fontSize: 10, opacity: 0.85 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ borderBlock: '1px solid rgba(255,255,255,0.45)', padding: '10px 0', fontSize: 13, letterSpacing: '0.1em' }}>
            {WEDDING_SAMPLE.dateFormattedMalay} · {WEDDING_SAMPLE.venue.name}
          </div>
        </header>

        {/* Editorial Couple Cards with Rotated Sidebars */}
        <section style={{ padding: '32px 20px' }} data-reveal>
          <div className="lux3-couple-split">
            <div style={{ padding: 18 }}>
              <img src={WEDDING_SAMPLE.photos.editorial} alt={WEDDING_SAMPLE.bride.fullName} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', marginBottom: 12 }} />
              <h3 className="lux3-serif" style={{ fontSize: 20, margin: '0 0 4px' }}>{WEDDING_SAMPLE.bride.fullName}</h3>
              <p style={{ fontSize: 12, margin: 0 }}>{WEDDING_SAMPLE.bride.parentsMalay}</p>
            </div>
            <div className="lux3-rotated-strip">The Bride</div>
          </div>

          <div className="lux3-script" style={{ fontSize: 42, textAlign: 'center', margin: '10px 0' }}>&amp;</div>

          <div className="lux3-couple-split reverse">
            <div className="lux3-rotated-strip">The Groom</div>
            <div style={{ padding: 18 }}>
              <img src={WEDDING_SAMPLE.photos.monochrome} alt={WEDDING_SAMPLE.groom.fullName} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', marginBottom: 12 }} />
              <h3 className="lux3-serif" style={{ fontSize: 20, margin: '0 0 4px' }}>{WEDDING_SAMPLE.groom.fullName}</h3>
              <p style={{ fontSize: 12, margin: 0 }}>{WEDDING_SAMPLE.groom.parentsMalay}</p>
            </div>
          </div>
        </section>

        {/* Verse */}
        <section style={{ padding: '0 24px 32px', textAlign: 'center' }} data-reveal>
          <p style={{ fontSize: 13, lineHeight: 1.7, margin: '0 0 6px' }}>{WEDDING_SAMPLE.verse.textMalay}</p>
          <span style={{ fontSize: 12, opacity: 0.85 }}>{WEDDING_SAMPLE.verse.ref}</span>
        </section>

        {/* Shadow-Lifted Two-Tier Event Cards */}
        <section style={{ padding: '0 20px 32px' }} data-reveal>
          {WEDDING_SAMPLE.events.map((ev) => (
            <div key={ev.id} className="lux3-event-card">
              <img src={WEDDING_SAMPLE.photos.venue} alt={ev.title} style={{ width: '100%', height: 150, objectFit: 'cover', display: 'block' }} />
              <div className="lux3-event-body">
                <div className="lux3-event-strip">{ev.title}</div>
                <div style={{ padding: '18px 16px', textAlign: 'center' }}>
                  <div style={{ fontSize: 12, letterSpacing: '0.12em' }}>AHAD</div>
                  <div className="lux3-serif" style={{ fontSize: 38, lineHeight: 1.1, borderBlock: '1px solid #d5cbb8', margin: '6px auto', width: 72 }}>20</div>
                  <div style={{ fontSize: 12, marginBottom: 8 }}>JUNI 2027 · {ev.time}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>{ev.venue}</div>
                  <a
                    href={WEDDING_SAMPLE.venue.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#b09b7b', color: '#ffffff', padding: '8px 16px', borderRadius: 6, fontSize: 12, textDecoration: 'none' }}
                  >
                    <MapPin size={13} /> Google Maps
                  </a>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Dress Code & Gift */}
        <section style={{ padding: '0 20px 32px' }} data-reveal>
          <div className="lux3-cream-box" style={{ textAlign: 'center', marginBottom: 20 }}>
            <h3 className="lux3-script" style={{ fontSize: 34, margin: '0 0 8px' }}>Dress Code</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
              {['#F3EDE3', '#B09B7B', '#D4C5B2', '#8C7A60', '#4F4F4F'].map((c) => (
                <span key={c} style={{ width: 30, height: 30, borderRadius: '50%', background: c, border: '1px solid rgba(0,0,0,0.12)' }} />
              ))}
            </div>
          </div>

          <div className="lux3-cream-box" style={{ textAlign: 'center' }}>
            <h3 className="lux3-serif" style={{ fontSize: 24, margin: '0 0 8px' }}>Wedding Gift</h3>
            <button
              type="button"
              onClick={() => setGiftOpen((v) => !v)}
              style={{ background: '#b09b7b', color: '#ffffff', border: 'none', padding: '10px 22px', borderRadius: 999, fontSize: 12, cursor: 'pointer' }}
            >
              {giftOpen ? 'SEMBUNYIKAN' : 'KLIK DI SINI'}
            </button>
            {giftOpen && WEDDING_SAMPLE.gifts.map((g) => (
              <div key={g.accountNumber} style={{ marginTop: 14, padding: 12, background: '#ffffff', borderRadius: 8 }}>
                <strong>{g.bank}</strong>
                <div style={{ fontFamily: 'DM Mono, monospace', margin: '4px 0' }}>{g.accountNumber}</div>
                <button
                  type="button"
                  onClick={() => { navigator.clipboard?.writeText(g.accountNumber); setCopied(g.accountNumber); setTimeout(() => setCopied(''), 1800); }}
                  style={{ background: '#4f4f4f', color: '#ffffff', border: 'none', padding: '6px 12px', borderRadius: 6, fontSize: 11, cursor: 'pointer' }}
                >
                  {copied === g.accountNumber ? <><Check size={12} /> Tersalin</> : <><Copy size={12} /> Copy</>}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* RSVP */}
        <section style={{ padding: '0 20px 36px' }} data-reveal>
          <div className="lux3-cream-box">
            <h3 className="lux3-serif" style={{ fontSize: 24, textAlign: 'center', margin: '0 0 14px' }}>RSVP &amp; Wishes</h3>
            <form onSubmit={handleWish} style={{ display: 'grid', gap: 10 }}>
              <input placeholder="Nama Anda" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: 10, border: '1px solid #d5cbb8', borderRadius: 6 }} required />
              <select value={form.attendance} onChange={(e) => setForm({ ...form, attendance: e.target.value })} style={{ padding: 10, border: '1px solid #d5cbb8', borderRadius: 6 }}>
                <option>Hadir</option>
                <option>Masih Ragu</option>
                <option>Tidak Hadir</option>
              </select>
              <textarea rows={3} placeholder="Tulis Ucapan" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ padding: 10, border: '1px solid #d5cbb8', borderRadius: 6 }} required />
              <button type="submit" style={{ background: '#b09b7b', color: '#ffffff', border: 'none', padding: 11, borderRadius: 6, fontWeight: 600, cursor: 'pointer' }}>Kirim</button>
            </form>
            <div style={{ marginTop: 16 }}>
              {wishes.map((w) => (
                <div key={w.id} style={{ padding: '10px 0', borderBottom: '1px solid #e8dfd1', fontSize: 13 }}>
                  <strong>{w.name}</strong> <span style={{ fontSize: 11, color: '#7c684d' }}>({w.attendance})</span>
                  <p style={{ margin: '4px 0 0' }}>{w.message}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer style={{ padding: '24px 20px', textAlign: 'center', fontSize: 12, opacity: 0.9 }}>
          {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName} · Luxury 03 · InviteKita
        </footer>
      </main>

      {opened && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label="Toggle music"
          style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 50, width: 42, height: 42, borderRadius: '50%', background: '#4f4f4f', color: '#ffffff', border: '1px solid #ffffff', display: 'grid', placeItems: 'center', cursor: 'pointer' }}
        >
          {playing ? <Pause size={16} /> : <Music size={16} />}
        </button>
      )}
    </div>
  );
}
