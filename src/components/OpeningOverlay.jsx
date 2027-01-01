import { useEffect, useRef, useState } from 'react';
import SnowScene from './SnowScene.jsx';
import { HeartIcon, MusicNoteIcon } from './Icons.jsx';
import './OpeningOverlay.css';

const STARS = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37 + 9) % 96}%`,
  top: `${(i * 53 + 5) % 67}%`,
  size: i % 6 === 0 ? 3 : i % 3 === 0 ? 2 : 1.4,
  delay: `${(i % 8) * 0.45}s`,
  duration: `${2.1 + (i % 5) * 0.65}s`,
}));

const BURST_HEARTS = [
  { tx: '-30vw', ty: '-34vh', rot: '-24deg', scale: 1.05, delay: '0.05s', size: 20, colour: '#ffd2dd' },
  { tx: '-16vw', ty: '-46vh', rot: '18deg', scale: 0.8, delay: '0.16s', size: 14, colour: '#ff9db6' },
  { tx: '-6vw', ty: '-38vh', rot: '-12deg', scale: 1.25, delay: '0s', size: 26, colour: '#ffb3c6' },
  { tx: '8vw', ty: '-46vh', rot: '28deg', scale: 0.9, delay: '0.12s', size: 16, colour: '#ffdbe5' },
  { tx: '24vw', ty: '-36vh', rot: '14deg', scale: 1.1, delay: '0.08s', size: 22, colour: '#ff8ba9' },
  { tx: '34vw', ty: '-22vh', rot: '36deg', scale: 0.75, delay: '0.2s', size: 14, colour: '#ffc4d3' },
  { tx: '-36vw', ty: '-16vh', rot: '-32deg', scale: 0.72, delay: '0.22s', size: 13, colour: '#f4b6d3' },
  { tx: '-22vw', ty: '-22vh', rot: '22deg', scale: 1, delay: '0.02s', size: 18, colour: '#fff1f3' },
  { tx: '14vw', ty: '-22vh', rot: '-18deg', scale: 0.85, delay: '0.18s', size: 15, colour: '#ffe0e7' },
  { tx: '2vw', ty: '-52vh', rot: '10deg', scale: 0.65, delay: '0.24s', size: 12, colour: '#ffb8cb' },
  { tx: '-11vw', ty: '-26vh', rot: '30deg', scale: 0.7, delay: '0.26s', size: 13, colour: '#f6c4dc' },
  { tx: '20vw', ty: '-28vh', rot: '-30deg', scale: 0.95, delay: '0.1s', size: 17, colour: '#ffd0da' },
];

export default function OpeningOverlay({ onOpen, onDone }) {
  const [musicOn, setMusicOn] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const timerRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      buttonRef.current?.focus({ preventScroll: true });
    }, 700);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleOpen = () => {
    if (leaving) return;
    setLeaving(true);
    onOpen?.(musicOn);

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    timerRef.current = window.setTimeout(
      () => onDone?.(),
      prefersReducedMotion ? 50 : 1620,
    );
  };

  return (
    <div
      className={`opening ${leaving ? 'opening--leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-title"
    >
      <SnowScene className="opening__snow" density={0.8} />

      <div className="opening__sky" aria-hidden="true">
        <span className="opening__moon" />
        <span className="opening__aurora opening__aurora--rose" />
        <span className="opening__aurora opening__aurora--lilac" />
        <span className="opening__aurora opening__aurora--peach" />
        <div className="opening__stars">
          {STARS.map((star, index) => (
            <span
              key={index}
              className="opening__star"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}
        </div>
      </div>

      <div className="opening__hills" aria-hidden="true">
        <svg viewBox="0 0 1440 360" preserveAspectRatio="none">
          <path
            d="M0,170 C220,110 420,230 720,165 C980,110 1210,190 1440,130 L1440,360 L0,360 Z"
            fill="rgba(255, 214, 228, 0.24)"
          />
          <path
            d="M0,235 C250,175 500,270 800,215 C1080,165 1280,230 1440,195 L1440,360 L0,360 Z"
            fill="rgba(235, 196, 236, 0.3)"
          />
          <path
            d="M0,290 C300,245 560,310 900,270 C1140,243 1300,275 1440,260 L1440,360 L0,360 Z"
            fill="rgba(255, 235, 242, 0.4)"
          />
        </svg>
      </div>

      <main className="opening__content">
        <div className="opening__emblem" aria-hidden="true">
          <span className="opening__emblem-ring" />
          <span className="opening__envelope">
            <svg viewBox="0 0 72 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="8" y="15" width="56" height="36" rx="6" fill="#fff7f2" />
              <path
                d="M10.5 19.5 36 38l25.5-18.5"
                stroke="#c44a69"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                d="m12.5 48.5 17-13.5M59.5 48.5l-17-13.5"
                stroke="rgba(196, 74, 105, 0.42)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M36 10.6c1.6-2.8 5.4-3.2 7.3-1 1.9-2.2 5.7-1.8 7.3 1 1.5 2.6.5 5.6-1.9 7.7L36 28.2l-12.7-9.9c-2.4-2.1-3.4-5.1-1.9-7.7 1.6-2.8 5.4-3.2 7.3-1 1.9-2.2 5.7-1.8 7.3 1Z"
                fill="#d4556f"
                transform="translate(23.7 2.2) scale(0.48)"
              />
            </svg>
          </span>
        </div>

        <p className="opening__eyebrow">A little something, just for you</p>

        <h1 id="opening-title" className="opening__title">
          <span className="opening__title-line">Hey, My Favourite</span>{' '}
          <span className="opening__title-line">
            Person...{' '}
            <span className="opening__heart" aria-hidden="true">
              ❤️
            </span>
          </span>
        </h1>

        <p className="opening__subtitle">I made something special for you.</p>

        <div className="opening__actions">
          <button
            ref={buttonRef}
            type="button"
            className="opening__cta"
            onClick={handleOpen}
            disabled={leaving}
          >
            <span className="opening__cta-label">Open Your Surprise</span>{' '}
            <span className="opening__cta-emoji" aria-hidden="true">
              💌
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={musicOn}
            aria-label="Play I Think They Call This Love while you explore"
            className={`opening__music ${musicOn ? 'is-on' : ''}`}
            onClick={() => setMusicOn((value) => !value)}
            disabled={leaving}
          >
            <MusicNoteIcon className="opening__music-icon" />
            <span className="opening__music-label">
              Play <em>I Think They Call This Love</em>
            </span>
            <span className="opening__switch" aria-hidden="true">
              <span className="opening__switch-knob" />
            </span>
          </button>

          <p className="opening__hint">
            Best experienced with the sound on <span aria-hidden="true">🎧</span>
          </p>
        </div>
      </main>

      {leaving && (
        <div className="opening__burst" aria-hidden="true">
          {BURST_HEARTS.map((heart, index) => (
            <HeartIcon
              key={index}
              className="opening__burst-heart"
              style={{
                '--tx': heart.tx,
                '--ty': heart.ty,
                '--rot': heart.rot,
                '--scale': heart.scale,
                '--delay': heart.delay,
                '--size': `${heart.size}px`,
                color: heart.colour,
              }}
            />
          ))}
        </div>
      )}

      <p className="opening__footnote">
        Made with love, only for you <span aria-hidden="true">❤</span>
      </p>
    </div>
  );
}
