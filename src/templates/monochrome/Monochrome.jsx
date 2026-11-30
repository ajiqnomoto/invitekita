import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Play, Pause, ArrowLeft, Music } from 'lucide-react';
import { WEDDING_SAMPLE } from '../../data/weddingData';
import { useGuestName, useWebAudioMusic } from '../../hooks/useWeddingHelpers';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Monochrome.css';

const CALENDAR_DAYS = [
  { day: 'Jum', num: '18', active: false },
  { day: 'Sab', num: '19', active: false },
  { day: 'Min', num: '20', active: true },
  { day: 'Sen', num: '21', active: false },
  { day: 'Sel', num: '22', active: false },
];

export default function Monochrome() {
  const guestName = useGuestName('Preview Guest');
  const { playing, setPlaying, toggle: toggleMusic } = useWebAudioMusic();

  const [opened, setOpened] = useState(false);
  const [wishes, setWishes] = useState(WEDDING_SAMPLE.initialWishes);
  const [form, setForm] = useState({
    name: guestName,
    attendance: 'Dengan senang hati, saya hadir',
    message: '',
  });
  const [revealed, setRevealed] = useState({});
  const [copiedId, setCopiedId] = useState('');
  const [toast, setToast] = useState('');

  useScrollReveal([opened]);

  const handleOpen = () => {
    setOpened(true);
    setPlaying(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setWishes((prev) => [
      {
        id: Date.now(),
        name: form.name.trim(),
        attendance: form.attendance.includes('tidak') ? 'Tidak Hadir' : 'Hadir',
        message: form.message.trim(),
        time: 'Just now',
      },
      ...prev,
    ]);
    setForm((f) => ({ ...f, message: '' }));
  };

  const handleCopy = (bank, num) => {
    navigator.clipboard?.writeText(num);
    setCopiedId(bank);
    setToast(`Nomor ${bank} berhasil disalin`);
    setTimeout(() => {
      setCopiedId('');
      setToast('');
    }, 2000);
  };

  return (
    <div className={`mono-page ${opened ? 'is-opened' : ''}`}>
      <Link to="/templates" className="mono-back-pill">
        <ArrowLeft size={13} /> Templates
      </Link>

      {/* Cover Overlay */}
      <div className={`mono-cover ${opened ? 'is-open' : ''}`}>
        <div className="mono-cover-box">
          <div className="mono-initial-top">{WEDDING_SAMPLE.bride.initial}</div>
          <div className="mono-initial-amp">&amp;</div>
          <div className="mono-initial-bot">{WEDDING_SAMPLE.groom.initial}</div>

          <div style={{ textAlign: 'right', marginTop: 20 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.2em', color: '#777777' }}>KEPADA</div>
            <div className="mono-script" style={{ fontSize: 28, margin: '4px 0 10px' }}>
              {guestName}
            </div>
            <button type="button" className="mono-open-link" onClick={handleOpen}>
              BUKA UNDANGAN
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Left Fixed Portrait */}
      <aside
        className="mono-left-panel"
        style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.monochrome})` }}
      >
        <div style={{ fontSize: 11, letterSpacing: '0.26em', marginBottom: 8 }}>WEDDING OF</div>
        <div className="mono-script" style={{ fontSize: 42, lineHeight: 1.15 }}>
          {WEDDING_SAMPLE.bride.shortName}
          <br />
          &amp; {WEDDING_SAMPLE.groom.shortName}
        </div>
      </aside>

      {/* Right Scrollable 420px Editorial Column */}
      <main className="mono-right-col">
        {/* 5-Day Calendar Strip & Catat Tanggalnya */}
        <section className="mono-calendar-hero">
          <div style={{ fontSize: 12, letterSpacing: '0.26em', color: '#3f3f3f' }}>JUNI 2027</div>

          <div className="mono-cal-strip">
            {CALENDAR_DAYS.map((d) => (
              <div key={d.num}>
                <div className="mono-cal-day">{d.day}</div>
                {d.active ? (
                  <div className="mono-cal-heart" style={{ margin: '2px auto 0' }}>
                    <svg
                      viewBox="0 0 46 44"
                      width="46"
                      height="44"
                      style={{ position: 'absolute', inset: 0 }}
                      aria-hidden="true"
                    >
                      <path
                        className="mono-heart-path"
                        d="M23 40 C12 31 3 23 3 13 C3 7 8 2 14 2 C18 2 21 4 23 8 C25 4 28 2 32 2 C38 2 43 7 43 13 C43 23 34 31 23 40 Z"
                        fill="none"
                        stroke="#4A1414"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <span style={{ position: 'relative', zIndex: 1 }}>{d.num}</span>
                  </div>
                ) : (
                  <div className="mono-cal-num">{d.num}</div>
                )}
              </div>
            ))}
          </div>

          <div className="mono-dashed-line" />

          <div className="mono-script" style={{ fontSize: 34, color: '#8a8a8a', marginBottom: 6 }}>
            catat tanggalnya
          </div>
          <div style={{ fontSize: 11, letterSpacing: '0.24em', color: '#555555', marginBottom: 8 }}>
            PERNIKAHAN
          </div>
          <h1
            className="mono-serif"
            style={{ fontSize: 24, letterSpacing: '0.14em', margin: '0 0 10px' }}
          >
            {WEDDING_SAMPLE.bride.shortName.toUpperCase()} &amp;{' '}
            {WEDDING_SAMPLE.groom.shortName.toUpperCase()}
          </h1>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', color: '#4a1414', margin: 0 }}>
            {WEDDING_SAMPLE.dateFormattedMalay.toUpperCase()}
          </p>
        </section>

        {/* Verse & Monochrome Photo */}
        <section
          className="mono-quote-photo"
          style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.monochrome})` }}
        >
          <p className="mono-serif" style={{ fontSize: 14, lineHeight: 1.7, margin: '0 0 10px' }}>
            {WEDDING_SAMPLE.verse.textMalay}
          </p>
          <span style={{ fontSize: 11, letterSpacing: '0.16em', opacity: 0.85 }}>
            {WEDDING_SAMPLE.verse.ref}
          </span>
        </section>

        {/* Groom & Bride Watermark Portraits */}
        <section className="mono-person-card">
          <div className="mono-watermark">GROOM</div>
          <img src={WEDDING_SAMPLE.photos.editorial} alt={WEDDING_SAMPLE.groom.fullName} />
          <h2 className="mono-serif" style={{ fontSize: 21, margin: '0 0 6px' }}>
            {WEDDING_SAMPLE.groom.fullName}
          </h2>
          <p style={{ fontSize: 12, color: '#cccccc', margin: 0 }}>{WEDDING_SAMPLE.groom.parents}</p>
        </section>

        <section className="mono-person-card">
          <div className="mono-watermark">BRIDE</div>
          <img src={WEDDING_SAMPLE.photos.monochrome} alt={WEDDING_SAMPLE.bride.fullName} />
          <h2 className="mono-serif" style={{ fontSize: 21, margin: '0 0 6px' }}>
            {WEDDING_SAMPLE.bride.fullName}
          </h2>
          <p style={{ fontSize: 12, color: '#cccccc', margin: 0 }}>{WEDDING_SAMPLE.bride.parents}</p>
        </section>

        {/* Venue & Architectural Timeline */}
        <section>
          <div
            className="mono-venue-banner"
            style={{ backgroundImage: `url(${WEDDING_SAMPLE.photos.venue})` }}
          >
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.24em', marginBottom: 6 }}>
                PROSESI PERNIKAHAN
              </div>
              <div className="mono-serif" style={{ fontSize: 26 }}>
                Rangkaian Acara
              </div>
            </div>
          </div>

          {WEDDING_SAMPLE.events.slice(0, 2).map((ev) => (
            <div key={ev.id} className="mono-event-row">
              <div className="mono-vertical-time">{ev.timeShort}</div>
              <div>
                <h3 className="mono-serif" style={{ fontSize: 22, margin: '0 0 6px', color: '#4a1414' }}>
                  {ev.title}
                </h3>
                <p style={{ fontSize: 13, fontWeight: 600, margin: '0 0 4px' }}>{ev.date}</p>
                <p style={{ fontSize: 12, color: '#555555', margin: '0 0 10px' }}>{ev.venue}</p>
                <a
                  href={WEDDING_SAMPLE.venue.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    letterSpacing: '0.14em',
                    color: '#4a1414',
                    textDecoration: 'none',
                    borderBottom: '1px solid #4a1414',
                    paddingBottom: 2,
                  }}
                >
                  <MapPin size={12} /> BUKA PETA
                </a>
              </div>
            </div>
          ))}
        </section>

        {/* Marquee Ribbon */}
        <div className="mono-marquee" aria-hidden="true">
          <div className="mono-marquee-track">
            MOMEN-MOMEN YANG MENJADI KISAH KAMI · {WEDDING_SAMPLE.dateNumeric} · KLGCC, KUALA LUMPUR ·&nbsp;
            MOMEN-MOMEN YANG MENJADI KISAH KAMI · {WEDDING_SAMPLE.dateNumeric} · KLGCC, KUALA LUMPUR ·&nbsp;
          </div>
        </div>

        {/* Burgundy RSVP Card */}
        <section className="mono-burgundy-block">
          <div style={{ fontSize: 11, letterSpacing: '0.2em', opacity: 0.8 }}>KEHADIRAN</div>
          <div className="mono-script" style={{ fontSize: 34, marginBottom: 18 }}>
            Anda
          </div>

          <form onSubmit={handleSubmit}>
            <input
              className="mono-line-input"
              placeholder="NAMA"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            {[
              'Dengan senang hati, saya hadir',
              'Mohon maaf, saya tidak dapat hadir',
            ].map((opt) => (
              <button
                key={opt}
                type="button"
                className={`mono-att-btn ${form.attendance === opt ? 'active' : ''}`}
                onClick={() => setForm({ ...form, attendance: opt })}
              >
                {opt}
              </button>
            ))}
            <textarea
              className="mono-line-input"
              rows={2}
              placeholder="UCAPAN & DOA"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <button type="submit" className="mono-offwhite-btn">
              KIRIM UCAPAN
            </button>
          </form>
        </section>

        {/* Wishes with LOVE Watermark */}
        <section className="mono-wishes-wrap">
          <div className="mono-love-watermark">LOVE</div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 11, letterSpacing: '0.2em', color: '#666666' }}>
              PESAN &amp; HARAPAN
            </div>
            <h3 className="mono-serif" style={{ fontSize: 24, margin: '4px 0 18px' }}>
              Ucapan &amp; Doa
            </h3>

            {wishes.map((w) => (
              <div
                key={w.id}
                style={{
                  padding: '12px 0',
                  borderBottom: '1px solid #e0e0e0',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <strong>{w.name}</strong>
                  <span style={{ fontSize: 11, color: '#4a1414' }}>{w.attendance}</span>
                </div>
                <p style={{ fontSize: 13, color: '#3f3f3f', margin: '4px 0 0' }}>{w.message}</p>
              </div>
            ))}
            <p style={{ fontSize: 11, letterSpacing: '0.16em', color: '#666666', marginTop: 14 }}>
              {wishes.length} UCAPAN
            </p>
          </div>
        </section>

        {/* Amplop Digital */}
        <section className="mono-burgundy-block">
          <div style={{ fontSize: 11, letterSpacing: '0.2em', opacity: 0.8 }}>AMPLOP DIGITAL</div>
          <div className="mono-script" style={{ fontSize: 34, marginBottom: 14 }}>
            Kirim Hadiah
          </div>

          {WEDDING_SAMPLE.gifts.map((g) => {
            const isShown = !!revealed[g.bank];
            return (
              <div key={g.bank} className="mono-gift-row">
                <div style={{ fontSize: 12, letterSpacing: '0.14em', fontWeight: 600 }}>
                  {g.bank.toUpperCase()}
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 16, margin: '6px 0' }}>
                  {isShown ? g.accountNumber : '••••••••••••'}
                </div>
                <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 10 }}>{g.accountName}</div>
                <button
                  type="button"
                  className="mono-text-action"
                  onClick={() => setRevealed((r) => ({ ...r, [g.bank]: !r[g.bank] }))}
                >
                  {isShown ? 'SEMBUNYIKAN' : 'TAMPILKAN'}
                </button>
                <button
                  type="button"
                  className="mono-text-action"
                  onClick={() => handleCopy(g.bank, g.accountNumber)}
                >
                  {copiedId === g.bank ? '✓ TERSALIN' : 'SALIN'}
                </button>
              </div>
            );
          })}
        </section>

        {/* Color Portrait & Closing */}
        <section style={{ padding: '32px 24px', textAlign: 'center', background: '#f5f5f5' }}>
          <img
            src={WEDDING_SAMPLE.photos.garden}
            alt="Afifah and Haziq"
            style={{
              width: '100%',
              aspectRatio: '3 / 4',
              objectFit: 'cover',
              border: '4px solid #4a1414',
              marginBottom: 24,
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14 }}>
            <span className="mono-float-note" style={{ animationDelay: '0s' }}>
              <Music size={16} />
            </span>
            <div className="mono-script" style={{ fontSize: 42, color: '#4a1414' }}>
              Terima kasih
            </div>
            <span className="mono-float-note" style={{ animationDelay: '1.2s' }}>
              <Music size={14} />
            </span>
          </div>
          <p style={{ fontSize: 12, color: '#555555', lineHeight: 1.6, margin: '8px 0 0' }}>
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan
            hadir di {WEDDING_SAMPLE.venue.name}.
          </p>
        </section>

        <footer
          style={{
            background: '#4a1414',
            color: '#f8f4ee',
            padding: '16px 24px',
            textAlign: 'center',
            fontSize: 11,
            letterSpacing: '0.12em',
          }}
        >
          2027 · Invitation designed by InviteKita
        </footer>
      </main>

      {opened && (
        <button
          type="button"
          className="mono-audio-fab"
          aria-label={playing ? 'Pause audio' : 'Play audio'}
          onClick={toggleMusic}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
      )}

      {toast && <div className="mono-toast">{toast}</div>}
    </div>
  );
}
