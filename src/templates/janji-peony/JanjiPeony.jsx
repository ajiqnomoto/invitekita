import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Copy, Check, Pause, Play, RotateCcw } from 'lucide-react';
import { WEDDING_SAMPLE } from '../../data/weddingData';
import { useCountdown, useGuestName, useWebAudioMusic } from '../../hooks/useWeddingHelpers';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './JanjiPeony.css';

const SLIDES = [
  WEDDING_SAMPLE.photos.garden,
  WEDDING_SAMPLE.photos.editorial,
  WEDDING_SAMPLE.photos.venue,
];

export default function JanjiPeony() {
  const guestName = useGuestName('Bapak/Ibu/Saudara/i');
  const countdown = useCountdown(WEDDING_SAMPLE.dateISO);
  const { playing, setPlaying, toggle: toggleMusic } = useWebAudioMusic();

  const [stage, setStage] = useState('cover'); // 'cover' | 'intro' | 'open'
  const [slideIdx, setSlideIdx] = useState(0);
  const [slidePaused, setSlidePaused] = useState(false);
  const [copied, setCopied] = useState('');
  const [wishes, setWishes] = useState(WEDDING_SAMPLE.initialWishes);
  const [form, setForm] = useState({ name: '', attendance: 'Hadir', message: '' });

  useScrollReveal([stage]);

  useEffect(() => {
    if (stage !== 'intro') return;
    const t = setTimeout(() => setStage('open'), 2800);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'open' || slidePaused) return;
    const id = setInterval(() => setSlideIdx((i) => (i + 1) % SLIDES.length), 3500);
    return () => clearInterval(id);
  }, [stage, slidePaused]);

  const startIntro = () => {
    setStage('intro');
    setPlaying(true);
  };

  const handleWish = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setWishes((p) => [{ id: Date.now(), name: form.name.trim(), attendance: form.attendance, message: form.message.trim(), time: 'Just now' }, ...p]);
    setForm({ name: '', attendance: 'Hadir', message: '' });
  };

  return (
    <div className="jp-page">
      <Link to="/templates" className="jp-back-pill">
        <ArrowLeft size={13} /> Templates
      </Link>

      {/* Cover */}
      <div className={`jp-cover ${stage !== 'cover' ? 'is-hidden' : ''}`}>
        <div className="jp-cover-inner">
          <div style={{ fontSize: 11, letterSpacing: '0.2em', color: '#8b1e24', marginBottom: 8 }}>
            WEDDING INVITATION
          </div>
          <h1 className="jp-serif" style={{ fontSize: 40, margin: '0 0 8px' }}>
            {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
          </h1>
          <p style={{ fontSize: 13, color: '#4a4340', margin: '0 0 18px' }}>
            Kepada Yth. <strong>{guestName}</strong> di tempat
          </p>
          <div>
            <button type="button" className="jp-crimson-btn" onClick={startIntro}>
              Buka Undangan
            </button>
          </div>
          <p style={{ fontSize: 10, letterSpacing: '0.14em', color: '#7a706b', marginTop: 24 }}>
            JANJI PEONY · INVITEKITA
          </p>
        </div>
      </div>

      {/* Multi-Stage Palace Gate Intro */}
      {stage === 'intro' && (
        <div className="jp-intro-stage">
          <div className="jp-intro-inner">
            <span className="jp-butterfly" style={{ top: '22%', left: '18%' }}>🦋</span>
            <span className="jp-butterfly" style={{ top: '30%', right: '20%', animationDelay: '0.8s' }}>🦋</span>
            <button type="button" className="jp-skip-btn" onClick={() => setStage('open')}>
              Lewati animasi
            </button>
            <div className="jp-gate-arch">
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.2em', color: '#fdd79a' }}>THE WEDDING OF</div>
                <div className="jp-serif" style={{ fontSize: 32, marginTop: 6 }}>
                  {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="jp-col">
        {/* Frosted Arch Hero */}
        <header className="jp-hero" style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.venue})` }}>
          <div className="jp-arch-panel">
            <div className="jp-knot"><span style={{ transform: 'rotate(-45deg)' }}>✦</span></div>
            <div className="jp-eyebrow">THE WEDDING OF</div>
            <h2 className="jp-serif" style={{ fontSize: 36, margin: '0 0 8px' }}>
              {WEDDING_SAMPLE.bride.shortName} &amp; {WEDDING_SAMPLE.groom.shortName}
            </h2>
            <div className="jp-mono" style={{ fontSize: 14, color: '#8b1e24', marginBottom: 8 }}>
              {WEDDING_SAMPLE.dateNumeric}
            </div>
            <p style={{ fontSize: 13, color: '#4a4340', margin: 0 }}>Dua hati, satu janji.</p>
          </div>
        </header>

        {/* Couple */}
        <section className="jp-section" style={{ textAlign: 'center' }} data-reveal>
          <div className="jp-eyebrow">SEBUAH AWAL YANG INDAH</div>
          <h3 className="jp-serif" style={{ fontSize: 28, margin: '0 0 22px' }}>Menjadi satu, selamanya.</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <img src={WEDDING_SAMPLE.photos.editorial} alt={WEDDING_SAMPLE.bride.fullName} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 8, border: '1px solid #c89d54' }} />
              <div className="jp-serif" style={{ fontSize: 18, marginTop: 10 }}>{WEDDING_SAMPLE.bride.fullName}</div>
              <div style={{ fontSize: 11, color: '#6b625d', marginTop: 4 }}>{WEDDING_SAMPLE.bride.parentsMalay}</div>
            </div>
            <div>
              <img src={WEDDING_SAMPLE.photos.monochrome} alt={WEDDING_SAMPLE.groom.fullName} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 8, border: '1px solid #c89d54' }} />
              <div className="jp-serif" style={{ fontSize: 18, marginTop: 10 }}>{WEDDING_SAMPLE.groom.fullName}</div>
              <div style={{ fontSize: 11, color: '#6b625d', marginTop: 4 }}>{WEDDING_SAMPLE.groom.parentsMalay}</div>
            </div>
          </div>
        </section>

        {/* Save The Date Slideshow */}
        <section
          className="jp-section"
          style={{
            position: 'relative',
            backgroundImage: `url(${SLIDES[slideIdx]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: '#ffffff',
            textAlign: 'center',
          }}
          data-reveal
        >
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(43, 37, 35, 0.68)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 11, letterSpacing: '0.18em', color: '#fdd79a' }}>SAVE THE DATE</div>
            <h3 className="jp-serif" style={{ fontSize: 30, margin: '6px 0 18px' }}>{WEDDING_SAMPLE.dateFormattedMalay}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 }}>
              {[
                ['Hari', countdown.days],
                ['Jam', countdown.hours],
                ['Menit', countdown.minutes],
                ['Detik', countdown.seconds],
              ].map(([l, v]) => (
                <div key={l} style={{ background: 'rgba(255,255,255,0.12)', padding: '10px 4px', borderRadius: 6 }}>
                  <div className="jp-mono" style={{ fontSize: 22 }}>{v}</div>
                  <div style={{ fontSize: 11 }}>{l}</div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSlidePaused((p) => !p)}
              style={{ background: 'rgba(255,255,255,0.18)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.4)', padding: '6px 14px', borderRadius: 999, fontSize: 12, cursor: 'pointer' }}
            >
              {slidePaused ? <><Play size={12} /> Putar foto</> : <><Pause size={12} /> Jeda foto</>}
            </button>
          </div>
        </section>

        {/* Events */}
        <section className="jp-section" data-reveal>
          <div className="jp-eyebrow">DENGAN DOA &amp; RESTU</div>
          <h3 className="jp-serif" style={{ fontSize: 28, margin: '0 0 18px' }}>Hari yang kami nantikan</h3>
          {WEDDING_SAMPLE.events.slice(0, 2).map((ev) => (
            <div key={ev.id} style={{ border: '1px solid #c89d54', borderRadius: 8, padding: 18, marginBottom: 14, background: '#ffffff' }}>
              <div className="jp-serif" style={{ fontSize: 22, color: '#8b1e24' }}>{ev.title}</div>
              <div style={{ fontSize: 13, fontWeight: 600, margin: '4px 0' }}>{ev.dateMalay} · {ev.time}</div>
              <div style={{ fontSize: 12, color: '#6b625d', marginBottom: 12 }}>{ev.venue}</div>
              <a href={WEDDING_SAMPLE.venue.mapsUrl} target="_blank" rel="noreferrer" className="jp-crimson-btn" style={{ fontSize: 12, padding: '8px 14px' }}>
                <MapPin size={13} /> Lihat lokasi
              </a>
            </div>
          ))}
        </section>

        {/* Jejak Dua Hati */}
        <section className="jp-section" data-reveal>
          <div className="jp-eyebrow">JEJAK DUA HATI</div>
          <h3 className="jp-serif" style={{ fontSize: 28, margin: '0 0 18px' }}>Cerita kami</h3>
          {WEDDING_SAMPLE.story.map((s, idx) => (
            <div key={s.date} style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
              <div className="jp-serif" style={{ fontSize: 28, color: '#8b1e24', lineHeight: 1 }}>0{idx + 1}</div>
              <div>
                <div style={{ fontSize: 11, color: '#6b625d' }}>{s.date}</div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{s.title}</div>
                <p style={{ fontSize: 13, color: '#4a4340', margin: '4px 0 0' }}>{s.summary}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Tanda Kasih */}
        <section className="jp-section" data-reveal>
          <div className="jp-eyebrow">TANDA KASIH</div>
          <h3 className="jp-serif" style={{ fontSize: 28, margin: '0 0 16px' }}>Amplop digital</h3>
          {WEDDING_SAMPLE.gifts.map((g) => (
            <div key={g.accountNumber} style={{ border: '1px solid #c89d54', borderRadius: 8, padding: 14, marginBottom: 10, background: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{g.bank}</div>
                <div className="jp-mono" style={{ fontSize: 15 }}>{g.accountNumber}</div>
                <div style={{ fontSize: 11, color: '#6b625d' }}>{g.accountName}</div>
              </div>
              <button
                type="button"
                className="jp-crimson-btn"
                style={{ padding: '7px 12px', fontSize: 11 }}
                onClick={() => { navigator.clipboard?.writeText(g.accountNumber); setCopied(g.accountNumber); setTimeout(() => setCopied(''), 1800); }}
              >
                {copied === g.accountNumber ? <><Check size={12} /> Tersalin</> : <><Copy size={12} /> Salin</>}
              </button>
            </div>
          ))}
        </section>

        {/* RSVP */}
        <section className="jp-section" data-reveal>
          <div className="jp-eyebrow">SAMPAI JUMPA DI HARI BAHAGIA</div>
          <h3 className="jp-serif" style={{ fontSize: 28, margin: '0 0 14px' }}>Konfirmasi kehadiran</h3>
          <form onSubmit={handleWish} style={{ display: 'grid', gap: 10 }}>
            <input placeholder="Nama Anda" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: 10, border: '1px solid #c89d54', borderRadius: 6 }} required />
            <select value={form.attendance} onChange={(e) => setForm({ ...form, attendance: e.target.value })} style={{ padding: 10, border: '1px solid #c89d54', borderRadius: 6 }}>
              <option>Hadir</option>
              <option>Tidak hadir</option>
              <option>Masih ragu</option>
            </select>
            <textarea rows={3} placeholder="Ucapan & doa" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ padding: 10, border: '1px solid #c89d54', borderRadius: 6 }} required />
            <button type="submit" className="jp-crimson-btn">Kirim konfirmasi &amp; ucapan</button>
          </form>
          <div style={{ marginTop: 16 }}>
            {wishes.map((w) => (
              <div key={w.id} style={{ padding: '10px 0', borderBottom: '1px solid #e6dfd1', fontSize: 13 }}>
                <strong>{w.name}</strong> · <span style={{ color: '#8b1e24', fontSize: 11 }}>{w.attendance}</span>
                <p style={{ margin: '4px 0 0' }}>{w.message}</p>
              </div>
            ))}
          </div>
        </section>

        <footer style={{ padding: '28px 24px', textAlign: 'center' }}>
          <button
            type="button"
            onClick={() => setStage('intro')}
            style={{ background: 'none', border: '1px solid #8b1e24', color: '#8b1e24', padding: '7px 14px', borderRadius: 999, fontSize: 12, cursor: 'pointer', marginBottom: 12, display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <RotateCcw size={12} /> Putar kembali pembukaan
          </button>
          <div style={{ fontSize: 11, color: '#6b625d', letterSpacing: '0.12em' }}>
            JANJI PEONY · INVITEKITA
          </div>
        </footer>
      </main>

      {stage === 'open' && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label="Toggle music"
          style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 50, width: 42, height: 42, borderRadius: '50%', background: '#8b1e24', color: '#f8f7f2', border: '1px solid #c89d54', display: 'grid', placeItems: 'center', cursor: 'pointer' }}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </div>
  );
}
