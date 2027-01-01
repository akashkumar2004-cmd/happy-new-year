import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Reveal from './Reveal.jsx';
import { ArrowUpIcon, HeartIcon, SparkleIcon } from './Icons.jsx';
import './Finale.css';

const STARS = Array.from({ length: 40 }, (_, index) => ({
  left: `${(index * 29 + 7) % 98}%`,
  top: `${(index * 43 + 3) % 86}%`,
  size: index % 7 === 0 ? 3 : index % 4 === 0 ? 2.2 : 1.5,
  delay: `${(index % 9) * 0.4}s`,
  duration: `${2.3 + (index % 6) * 0.55}s`,
  warm: index % 5 === 0,
}));

const ORBIT_HEARTS = [
  { angle: -38, radius: 1.34, size: 22, color: '#ff9db6', opacity: 0.95, dur: '19s', delay: '0s', scale: 1 },
  { angle: 32, radius: 1.42, size: 15, color: '#ffd3de', opacity: 0.86, dur: '24s', delay: '-6s', scale: 1 },
  { angle: 108, radius: 1.28, size: 17, color: '#e3c3fa', opacity: 0.82, dur: '21s', delay: '-11s', scale: 1 },
  { angle: 172, radius: 1.38, size: 24, color: '#ff86a4', opacity: 0.9, dur: '26s', delay: '-3s', scale: 1 },
  { angle: 236, radius: 1.3, size: 14, color: '#ffe0bd', opacity: 0.85, dur: '18s', delay: '-9s', scale: 1 },
  { angle: 298, radius: 1.4, size: 18, color: '#ffb3c6', opacity: 0.9, dur: '23s', delay: '-15s', scale: 1 },
];

const HEART_SPARKLES = [
  { top: '2%', left: '12%', size: 22, delay: '0s', dur: '3.6s' },
  { top: '16%', right: '4%', size: 16, delay: '1.2s', dur: '4.2s' },
  { top: '64%', left: '-2%', size: 14, delay: '2.1s', dur: '3.9s' },
  { top: '80%', right: '2%', size: 20, delay: '0.7s', dur: '4.6s' },
  { top: '-6%', right: '28%', size: 12, delay: '1.7s', dur: '3.3s' },
];

const SHOWER_COLOURS = [
  '#ff8fa9',
  '#ffc2d2',
  '#f45d86',
  '#ffd6df',
  '#d9b8f5',
  '#ffe3c2',
  '#ff7c9e',
];

// Deterministic pseudo-random values so the shower is varied but stable.
const SHOWER_HEARTS = Array.from({ length: 28 }, (_, index) => {
  const rand = (seed) => {
    const value = Math.sin((index + 1) * (seed + 1) * 12.9898) * 43758.5453;
    return value - Math.floor(value);
  };

  return {
    left: `${4 + rand(1) * 92}%`,
    size: 14 + rand(2) * 26,
    delay: `${rand(3) * 1.1}s`,
    duration: `${2.5 + rand(4) * 1.6}s`,
    drift: `${(rand(5) - 0.5) * 24}vw`,
    rot: `${(rand(6) - 0.5) * 96}deg`,
    scale: 0.82 + rand(7) * 0.45,
    color: SHOWER_COLOURS[index % SHOWER_COLOURS.length],
    halo: rand(8) > 0.6,
  };
});

/**
 * A hand-drawn "pleading face" so the hug button looks the same everywhere.
 * Some Windows / Linux emoji fonts still lack U+1F979 and would show a box.
 */
function PleadingFaceIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient
          id="pleadingFaceGrad"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(13 10) rotate(52) scale(29)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fff0a8" />
          <stop offset="0.45" stopColor="#ffd45e" />
          <stop offset="1" stopColor="#f7a92e" />
        </radialGradient>
      </defs>

      <circle cx="18" cy="18" r="16" fill="url(#pleadingFaceGrad)" stroke="#e79a20" strokeWidth="1.1" />
      <ellipse cx="18" cy="12.4" rx="9" ry="5.6" fill="#fff6c9" opacity="0.35" />
      <ellipse cx="10.4" cy="24.3" rx="2.7" ry="1.7" fill="#ff8f7a" opacity="0.45" />
      <ellipse cx="25.6" cy="24.3" rx="2.7" ry="1.7" fill="#ff8f7a" opacity="0.45" />

      <path
        d="M8.6 11.8c1.4-1.9 3.5-2.2 5.4-1.1M27.4 11.8c-1.4-1.9-3.5-2.2-5.4-1.1"
        stroke="#8a5316"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      <ellipse cx="12.7" cy="18.2" rx="2.75" ry="3.45" fill="#3d2030" />
      <ellipse cx="23.3" cy="18.2" rx="2.75" ry="3.45" fill="#3d2030" />
      <circle cx="11.8" cy="16.9" r="1.05" fill="#ffffff" />
      <circle cx="22.4" cy="16.9" r="1.05" fill="#ffffff" />
      <circle cx="13.7" cy="19.6" r="0.55" fill="#ffffff" opacity="0.85" />
      <circle cx="24.3" cy="19.6" r="0.55" fill="#ffffff" opacity="0.85" />
      <path
        d="M11.1 20.6c.6 1.3 1.7 2 2.9 2M24.9 20.6c-.6 1.3-1.7 2-2.9 2"
        stroke="#8fd8f2"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.75"
      />

      <path
        d="M14.3 25.1c1 1.25 2.2 1.25 3.7.35 1.5.9 2.7.9 3.7-.35"
        stroke="#8a5316"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartShower({ onDone }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 4300);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return createPortal(
    <div className="heart-shower" aria-hidden="true">
      <span className="heart-shower__flash" />
      <span className="heart-shower__ring" />

      {SHOWER_HEARTS.map((heart, index) => (
        <span
          key={index}
          className={`heart-shower__heart ${heart.halo ? 'heart-shower__heart--halo' : ''}`}
          style={{
            left: heart.left,
            '--size': `${heart.size}px`,
            '--delay': heart.delay,
            '--dur': heart.duration,
            '--drift': heart.drift,
            '--rot': heart.rot,
            '--scale': heart.scale,
            color: heart.color,
          }}
        >
          <HeartIcon />
        </span>
      ))}
    </div>,
    document.body,
  );
}

export default function Finale() {
  const [hugged, setHugged] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [messageKey, setMessageKey] = useState(0);
  const [showerKey, setShowerKey] = useState(0);
  const celebrateTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(celebrateTimer.current), []);

  const clearShower = useCallback(() => setShowerKey(0), []);

  const handleHug = () => {
    setHugged(true);
    setMessageKey((key) => key + 1);
    setCelebrating(true);

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      setShowerKey((key) => key + 1);
    }

    window.clearTimeout(celebrateTimer.current);
    celebrateTimer.current = window.setTimeout(() => setCelebrating(false), 1500);
  };

  return (
    <section id="finale" className="finale" aria-labelledby="finale-title">
      <div className="finale__dusk" aria-hidden="true" />

      <div className="finale__bg" aria-hidden="true">
        <span className="finale__aurora finale__aurora--rose" />
        <span className="finale__aurora finale__aurora--lilac" />

        {STARS.map((star, index) => (
          <span
            key={index}
            className={`finale__star ${star.warm ? 'finale__star--warm' : ''}`}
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

        <div className="finale__hills">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="none">
            <path
              d="M0 150C230 90 430 190 720 140C980 95 1190 170 1440 112V320H0V150Z"
              fill="#3a1750"
              fillOpacity="0.6"
            />
            <path
              d="M0 214C280 164 520 246 840 198C1090 160 1270 222 1440 188V320H0V214Z"
              fill="#28113d"
              fillOpacity="0.85"
            />
            <path
              d="M0 270C320 230 590 292 920 262C1140 243 1300 266 1440 254V320H0V270Z"
              fill="#190c27"
            />
          </svg>
        </div>
      </div>

      <div className="container finale__inner">
        <Reveal as="p" className="eyebrow eyebrow--dark finale__eyebrow">
          05 · My only wish
        </Reveal>

        <Reveal as="p" className="finale__lead" delay={60}>
          If I could make one wish for this New Year...
        </Reveal>

        <Reveal
          className={`finale__heart-stage ${hugged ? 'is-hugged' : ''} ${
            celebrating ? 'is-celebrating' : ''
          }`}
          variant="scale"
          delay={80}
          aria-hidden="true"
        >
          <span className="finale__aura" />
          <span className="finale__ring finale__ring--1" />
          <span className="finale__ring finale__ring--2" />
          <span className="finale__ring finale__ring--3" />

          {ORBIT_HEARTS.map((heart, index) => (
            <span
              key={index}
              className="finale__orbit-heart"
              style={{
                '--a': `${heart.angle}deg`,
                '--a-neg': `${-heart.angle}deg`,
                '--a-end': `${heart.angle + 360}deg`,
                '--a-neg-end': `${-heart.angle - 360}deg`,
                '--r': `${heart.radius}em`,
                '--size': `${heart.size}px`,
                '--opacity': heart.opacity,
                '--dur': heart.dur,
                '--delay': heart.delay,
                '--scale': heart.scale,
                color: heart.color,
              }}
            >
              <HeartIcon />
            </span>
          ))}

          {HEART_SPARKLES.map((sparkle, index) => (
            <SparkleIcon
              key={index}
              className="finale__spark"
              style={{
                top: sparkle.top,
                left: sparkle.left,
                right: sparkle.right,
                width: `${sparkle.size}px`,
                height: `${sparkle.size}px`,
                '--delay': sparkle.delay,
                '--dur': sparkle.dur,
              }}
            />
          ))}

          <svg className="finale__heart" viewBox="0 0 420 380" fill="none">
            <defs>
              <linearGradient
                id="finaleHeartGrad"
                x1="76"
                y1="58"
                x2="352"
                y2="358"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#ffd3de" />
                <stop offset="0.3" stopColor="#ff97b0" />
                <stop offset="0.64" stopColor="#e2557b" />
                <stop offset="1" stopColor="#9f2a4d" />
              </linearGradient>

              <radialGradient
                id="finaleHeartShine"
                cx="0"
                cy="0"
                r="1"
                gradientTransform="translate(152 108) rotate(48) scale(104 78)"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#ffffff" stopOpacity="0.62" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>

              <radialGradient
                id="finaleHeartDepth"
                cx="0"
                cy="0"
                r="1"
                gradientTransform="translate(286 306) rotate(-128) scale(150 130)"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#6c1636" stopOpacity="0.52" />
                <stop offset="1" stopColor="#6c1636" stopOpacity="0" />
              </radialGradient>
            </defs>

            <path
              d="M210 350C118 282 52 220 52 142C52 88 94 48 146 48C176 48 200 64 210 88C220 64 244 48 274 48C326 48 368 88 368 142C368 220 302 282 210 350Z"
              fill="url(#finaleHeartGrad)"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="2"
            />
            <path
              d="M210 350C118 282 52 220 52 142C52 88 94 48 146 48C176 48 200 64 210 88C220 64 244 48 274 48C326 48 368 88 368 142C368 220 302 282 210 350Z"
              fill="url(#finaleHeartDepth)"
            />
            <path
              d="M210 350C118 282 52 220 52 142C52 88 94 48 146 48C176 48 200 64 210 88C220 64 244 48 274 48C326 48 368 88 368 142C368 220 302 282 210 350Z"
              fill="url(#finaleHeartShine)"
            />
            <path
              d="M96 122C104 88 134 72 166 80"
              stroke="#ffffff"
              strokeOpacity="0.6"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M104 106C111 92 123 84 136 82"
              stroke="#ffffff"
              strokeOpacity="0.5"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M258 288C272 278 286 266 297 253"
              stroke="#ffd9e2"
              strokeOpacity="0.35"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M210 48C214 59 221 66 232 70C221 74 214 81 210 92C206 81 199 74 188 70C199 66 206 59 210 48Z"
              fill="#fff3f5"
              fillOpacity="0.62"
              transform="translate(-92 -34) scale(0.5)"
            />
          </svg>
        </Reveal>

        <Reveal as="h2" id="finale-title" className="finale__title" delay={120}>
          It would be to spend another <em>thousand New Years</em> with you.
        </Reveal>

        <Reveal as="p" className="finale__love" delay={160}>
          I love you, sweetheart. ❤️
        </Reveal>

        <Reveal className="finale__actions" delay={200}>
          <button
            type="button"
            className={`btn finale__hug ${hugged ? 'is-given' : ''}`}
            onClick={handleHug}
            aria-label="One More Hug? 🥹"
          >
            <span>One More Hug?</span>{' '}
            <span className="finale__hug-face">
              <PleadingFaceIcon />
              <span className="finale__hug-face-char">🥹</span>
            </span>
            <HeartIcon className="finale__hug-heart" />
          </button>

          <div className="finale__message-slot" role="status" aria-live="polite">
            {hugged && (
              <p key={messageKey} className="finale__message">
                Sending you the biggest hug and a million kisses! 💋❤️
              </p>
            )}
          </div>
        </Reveal>
      </div>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__brand">
            <span className="site-footer__script">Us, Always</span>
            <span className="site-footer__meta">Made with all my heart · New Year 2027</span>
          </div>

          <a className="site-footer__top" href="#top">
            Back to the top
            <span className="site-footer__top-icon">
              <ArrowUpIcon />
            </span>
          </a>
        </div>
      </footer>

      {showerKey > 0 && <HeartShower key={showerKey} onDone={clearShower} />}
    </section>
  );
}
