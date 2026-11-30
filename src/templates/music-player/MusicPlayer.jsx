import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, MapPin, Copy, Check, ArrowLeft } from 'lucide-react';
import { WEDDING_SAMPLE } from '../../data/weddingData';
import { useCountdown, useGuestName, useWebAudioMusic } from '../../hooks/useWeddingHelpers';
import './MusicPlayer.css';

export default function MusicPlayer() {
  const guestName = useGuestName('Tamu Undangan');
  const countdown = useCountdown(WEDDING_SAMPLE.dateISO);
  const { playing, setPlaying, toggle: toggleMusic } = useWebAudioMusic();

  const [opened, setOpened] = useState(false);
  const [elapsed, setElapsed] = useState(4);
  const [copied, setCopied] = useState('');
  const [wishes, setWishes] = useState(WEDDING_SAMPLE.initialWishes);
  const [form, setForm] = useState({ name: '', attendance: 'HADIR', guests: '2 ORANG', message: '' });

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [playing]);

  const fmtTime = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

  const handleOpen = () => {
    setOpened(true);
    setPlaying(true);
  };

  const handleWish = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setWishes((p) => [{ id: Date.now(), name: form.name.trim(), attendance: form.attendance, message: form.message.trim(), time: 'Just now' }, ...p]);
    setForm({ name: '', attendance: 'HADIR', guests: '2 ORANG', message: '' });
  };

  return (
    <div className="sp-page">
      {/* Cover Splash */}
      <div className={`sp-cover ${opened ? 'is-open' : ''}`}>
        <div className="sp-cover-inner">
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', color: '#b3b3b3' }}>PLAYING FROM PLAYLIST</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>Kepada Yth. {guestName}</div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 22 }}>
              <div className="sp-eq">
                <span style={{ animationDelay: '0s' }} />
                <span style={{ animationDelay: '0.2s' }} />
                <span style={{ animationDelay: '0.4s' }} />
              </div>
              <img
                src={WEDDING_SAMPLE.photos.editorial}
                alt="Album cover"
                style={{ width: 170, height: 170, borderRadius: 12, objectFit: 'cover' }}
              />
              <div className="sp-eq">
                <span style={{ animationDelay: '0.3s' }} />
                <span style={{ animationDelay: '0.1s' }} />
                <span style={{ animationDelay: '0.5s' }} />
              </div>
            </div>

            <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 6px' }}>
              {WEDDING_SAMPLE.bride.shortName} &amp; <span style={{ color: '#1db954' }}>{WEDDING_SAMPLE.groom.shortName}</span>
            </h1>
            <p style={{ fontSize: 13, color: '#b3b3b3', margin: '0 0 18px' }}>
              {WEDDING_SAMPLE.dateFormattedMalay} · {WEDDING_SAMPLE.venue.name}
            </p>
            <div style={{ height: 4, background: '#282828', borderRadius: 99, margin: '0 auto 8px', maxWidth: 260, overflow: 'hidden' }}>
              <div style={{ width: '58%', height: '100%', background: '#1db954' }} />
            </div>
            <div className="sp-mono" style={{ display: 'flex', justifyContent: 'space-between', maxWidth: 260, margin: '0 auto 22px', fontSize: 11, color: '#b3b3b3' }}>
              <span>1:43</span>
              <span>2:57</span>
            </div>
            <button type="button" className="sp-play-glow" onClick={handleOpen} aria-label="Play to open invitation">
              <Play size={26} fill="currentColor" />
            </button>
            <p style={{ fontSize: 12, color: '#b3b3b3', marginTop: 14 }}>Tekan play untuk buka undangan</p>
          </div>

          <Link to="/templates" style={{ color: '#b3b3b3', fontSize: 12, textDecoration: 'none' }}>
            ← Back to InviteKita Templates
          </Link>
        </div>
      </div>

      <main className="sp-shell">
        {/* Sticky Top Nav */}
        <header className="sp-top-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/templates" style={{ color: '#ffffff' }} aria-label="Back to templates">
              <ArrowLeft size={18} />
            </Link>
            <span style={{ background: '#1db954', color: '#121212', fontWeight: 700, fontSize: 12, padding: '5px 10px', borderRadius: 999 }}>
              A&amp;H
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <a href="#sp-nikah" className="sp-pill">Nikah</a>
            <a href="#sp-events" className="sp-pill">Acara Spesial</a>
          </div>
        </header>

        {/* Now Playing Hero */}
        <section className="sp-section" id="sp-nikah">
          <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden' }}>
            <img src={WEDDING_SAMPLE.photos.monochrome} alt="Afifah and Haziq" style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #121212 0%, transparent 65%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 20 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#1db954', letterSpacing: '0.1em' }}>NOW PLAYING</span>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: '4px 0' }}>
                {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
              </h2>
              <p style={{ fontSize: 13, color: '#b3b3b3', margin: '0 0 14px' }}>{WEDDING_SAMPLE.dateFormatted}</p>
              <div className="sp-mono" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, textAlign: 'center', marginBottom: 14 }}>
                {[['DAYS', countdown.days], ['HOURS', countdown.hours], ['MIN', countdown.minutes], ['SEC', countdown.seconds]].map(([l, v]) => (
                  <div key={l} style={{ background: 'rgba(40,40,40,0.85)', padding: '8px 4px', borderRadius: 8 }}>
                    <div style={{ fontSize: 18, fontWeight: 700 }}>{v}</div>
                    <div style={{ fontSize: 9, color: '#b3b3b3' }}>{l}</div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={toggleMusic} style={{ width: 'fit-content', padding: '8px 18px', borderRadius: 999, background: '#1db954', color: '#121212', border: 'none', fontWeight: 700, fontSize: 12, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {playing ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Play</>}
              </button>
            </div>
          </div>
        </section>

        {/* Lyric / Verse Card */}
        <section className="sp-section">
          <div className="sp-card" style={{ borderLeft: '4px solid #1db954' }}>
            <div style={{ fontSize: 11, color: '#1db954', fontWeight: 700, marginBottom: 8 }}>{WEDDING_SAMPLE.verse.ref}</div>
            <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>{WEDDING_SAMPLE.verse.textMalay}</p>
          </div>
        </section>

        {/* Popular Artists (Couple) */}
        <section className="sp-section">
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 14px' }}>Popular Artists</h3>
          <div className="sp-artist-grid">
            <div className="sp-artist-card">
              <img src={WEDDING_SAMPLE.photos.editorial} alt={WEDDING_SAMPLE.bride.fullName} />
              <div style={{ background: '#a8e6cf', color: '#121212', padding: 12 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{WEDDING_SAMPLE.bride.shortName}</div>
                <div style={{ fontSize: 11 }}>{WEDDING_SAMPLE.bride.fullName}</div>
              </div>
            </div>
            <div className="sp-artist-card">
              <img src={WEDDING_SAMPLE.photos.monochrome} alt={WEDDING_SAMPLE.groom.fullName} />
              <div style={{ background: '#f7e38d', color: '#121212', padding: 12 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{WEDDING_SAMPLE.groom.shortName}</div>
                <div style={{ fontSize: 11 }}>{WEDDING_SAMPLE.groom.fullName}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Events */}
        <section className="sp-section" id="sp-events">
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 14px' }}>Live Events</h3>
          {WEDDING_SAMPLE.events.slice(0, 2).map((ev) => (
            <div key={ev.id} className="sp-card" style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{ev.title}</div>
              <div style={{ fontSize: 12, color: '#b3b3b3', margin: '4px 0 8px' }}>
                {ev.dateMalay} · {ev.time} · {ev.venue}
              </div>
              <a href={WEDDING_SAMPLE.venue.mapsUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#1db954', color: '#121212', padding: '7px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>
                <MapPin size={13} /> Buka Maps
              </a>
            </div>
          ))}
        </section>

        {/* Our Story Playlist */}
        <section className="sp-section">
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 12px' }}>Our Story · Playlist</h3>
          {WEDDING_SAMPLE.story.map((s, idx) => (
            <div key={s.date} className="sp-track-row">
              <span className="sp-mono" style={{ fontSize: 13, color: '#b3b3b3' }}>{idx + 1}</span>
              <img src={WEDDING_SAMPLE.photos.garden} alt={s.title} style={{ width: 44, height: 44, borderRadius: 4, objectFit: 'cover' }} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#b3b3b3' }}>{s.date}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Send a Gift */}
        <section className="sp-section">
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 12px' }}>Support the newlyweds</h3>
          {WEDDING_SAMPLE.gifts.map((g, idx) => (
            <div
              key={g.accountNumber}
              style={{
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                background: idx === 0 ? '#7f1d1d' : '#1e3a8a',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{g.bank}</div>
                <div className="sp-mono" style={{ fontSize: 15, margin: '4px 0' }}>{g.accountNumber}</div>
                <div style={{ fontSize: 11, opacity: 0.85 }}>{g.accountName}</div>
              </div>
              <button
                type="button"
                onClick={() => { navigator.clipboard?.writeText(g.accountNumber); setCopied(g.accountNumber); setTimeout(() => setCopied(''), 1800); }}
                style={{ background: '#ffffff', color: '#121212', border: 'none', padding: '7px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                {copied === g.accountNumber ? <><Check size={12} /> Tersalin</> : <><Copy size={12} /> Salin</>}
              </button>
            </div>
          ))}
        </section>

        {/* RSVP */}
        <section className="sp-section">
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 12px' }}>Ucapan &amp; Doa</h3>
          <form onSubmit={handleWish} className="sp-card" style={{ display: 'grid', gap: 10 }}>
            <input placeholder="Nama" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: 10, borderRadius: 6, border: '1px solid #3e3e3e', background: '#282828', color: '#ffffff' }} required />
            <div style={{ display: 'flex', gap: 8 }}>
              {['HADIR', 'TIDAK HADIR'].map((opt) => (
                <button key={opt} type="button" className={`sp-toggle-pill ${form.attendance === opt ? 'active' : ''}`} onClick={() => setForm({ ...form, attendance: opt })}>
                  {opt}
                </button>
              ))}
            </div>
            <textarea rows={3} placeholder="Tulis ucapan" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ padding: 10, borderRadius: 6, border: '1px solid #3e3e3e', background: '#282828', color: '#ffffff' }} required />
            <button type="submit" style={{ background: '#1db954', color: '#121212', border: 'none', padding: 11, borderRadius: 999, fontWeight: 700, cursor: 'pointer' }}>
              Kirim Ucapan
            </button>
          </form>
          <div style={{ marginTop: 14 }}>
            {wishes.map((w) => (
              <div key={w.id} style={{ padding: '10px 0', borderBottom: '1px solid #282828', fontSize: 13 }}>
                <strong>{w.name}</strong> <span style={{ fontSize: 11, color: '#1db954' }}>{w.attendance}</span>
                <p style={{ margin: '4px 0 0', color: '#d4d4d4' }}>{w.message}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Persistent Mini-Player */}
      {opened && (
        <div className="sp-mini-player">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src={WEDDING_SAMPLE.photos.editorial} alt="Mini cover" style={{ width: 38, height: 38, borderRadius: 6, objectFit: 'cover' }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>
                {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
              </div>
              <div className="sp-mono" style={{ fontSize: 11, color: '#b3b3b3' }}>
                The Wedding · {fmtTime(elapsed)}
              </div>
            </div>
          </div>
          <button type="button" onClick={toggleMusic} style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer' }} aria-label="Mini player toggle">
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
        </div>
      )}
    </div>
  );
}
