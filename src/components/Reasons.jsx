import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { HeartIcon, ReasonIcon, SparkleIcon } from './Icons.jsx';
import { reasons } from '../data/content.js';
import './Reasons.css';

const pad = (value) => String(value).padStart(2, '0');

const BURST_HEARTS = [
  { x: '-54px', y: '-98px', rot: '-28deg', scale: 1.05, delay: '0s', size: 16, color: '#ff9ab4' },
  { x: '-6px', y: '-124px', rot: '10deg', scale: 0.8, delay: '0.05s', size: 13, color: '#ffd0dc' },
  { x: '48px', y: '-92px', rot: '32deg', scale: 1.15, delay: '0.02s', size: 18, color: '#f58ba6' },
  { x: '-82px', y: '-42px', rot: '-40deg', scale: 0.85, delay: '0.1s', size: 14, color: '#f7bfd3' },
  { x: '78px', y: '-38px', rot: '24deg', scale: 0.95, delay: '0.08s', size: 15, color: '#ffb1c5' },
  { x: '-36px', y: '-70px', rot: '-18deg', scale: 0.7, delay: '0.15s', size: 12, color: '#ffc6d4' },
  { x: '22px', y: '-64px', rot: '40deg', scale: 0.65, delay: '0.18s', size: 11, color: '#ffe0e7' },
  { x: '-68px', y: '-8px', rot: '-46deg', scale: 0.8, delay: '0.12s', size: 13, color: '#ff8fae' },
  { x: '66px', y: '4px', rot: '46deg', scale: 0.7, delay: '0.16s', size: 12, color: '#d7b9f4' },
  { x: '0px', y: '-88px', rot: '0deg', scale: 1.35, delay: '0s', size: 20, color: '#fff0f3' },
];

function ReasonCard({ reason, index }) {
  const [flipped, setFlipped] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleToggle = () => {
    const next = !flipped;
    setFlipped(next);
    if (next) setBurstKey((key) => key + 1);
  };

  return (
    <button
      type="button"
      className={`reason reason--${reason.tone} ${flipped ? 'is-flipped' : ''}`}
      onClick={handleToggle}
      aria-pressed={flipped}
      aria-label={`${reason.title}. ${flipped ? 'Tap to hide the note.' : 'Tap to read the note.'}`}
    >
      <span className="reason__inner">
        <span className="reason__face reason__front" aria-hidden={flipped}>
          <span className="reason__top">
            <span className="reason__no">Reason {pad(index + 1)}</span>
            <HeartIcon className="reason__top-heart" />
          </span>

          <span className="reason__orb">
            <span className="reason__orb-ring" />
            <ReasonIcon name={reason.icon} className="reason__icon" />
          </span>

          <span className="reason__front-copy">
            <span className="reason__title">{reason.title}</span>
            <span className="reason__teaser">{reason.teaser}</span>
          </span>

          <span className="reason__hint">
            <span>Tap to open</span>
            <SparkleIcon className="reason__hint-icon" />
          </span>
        </span>

        <span className="reason__face reason__back" aria-hidden={!flipped}>
          <HeartIcon className="reason__back-watermark" />

          <span className="reason__back-top">
            <span className="reason__back-label">A little truth</span>
            <HeartIcon className="reason__back-heart" />
          </span>

          <span className="reason__title reason__title--back">{reason.title}</span>
          <span className="reason__note">{reason.note}</span>

          <span className="reason__back-foot">
            <SparkleIcon />
            and I fall for it every day
          </span>
        </span>
      </span>

      {flipped && (
        <span className="reason__burst" key={burstKey} aria-hidden="true">
          {BURST_HEARTS.map((heart, heartIndex) => (
            <HeartIcon
              key={heartIndex}
              className="reason__burst-heart"
              style={{
                '--x': heart.x,
                '--y': heart.y,
                '--rot': heart.rot,
                '--scale': heart.scale,
                '--delay': heart.delay,
                '--size': `${heart.size}px`,
                color: heart.color,
              }}
            />
          ))}
        </span>
      )}
    </button>
  );
}

export default function Reasons() {
  return (
    <section id="reasons" className="reasons section" aria-labelledby="reasons-title">
      <div className="reasons__bg" aria-hidden="true">
        <span className="reasons__blob reasons__blob--rose" />
        <span className="reasons__blob reasons__blob--lilac" />
        <span className="reasons__blob reasons__blob--gold" />
        <HeartIcon filled={false} className="reasons__float reasons__float--one" />
        <HeartIcon filled={false} className="reasons__float reasons__float--two" />
        <HeartIcon filled={false} className="reasons__float reasons__float--three" />
      </div>

      <div className="container">
        <Reveal as="header" className="section-head reasons__head">
          <p className="eyebrow">03 · Little reasons</p>
          <h2 id="reasons-title">
            Things I Love <em>About You</em>{' '}
            <span className="reasons__heading-heart">❤️</span>
          </h2>
          <p>
            Tap a card to open a little piece of my heart. There are a million more
            where these came from.
          </p>
        </Reveal>

        <div className="reasons__grid">
          {reasons.map((reason, index) => (
            <Reveal
              key={reason.id}
              className="reasons__cell"
              delay={(index % 3) * 85}
              variant="up"
            >
              <ReasonCard reason={reason} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="reasons__foot" delay={80}>
          <p>…and those are only six of a million reasons.</p>
        </Reveal>
      </div>
    </section>
  );
}
