import Reveal from './Reveal.jsx';
import { HeartIcon, SparkleIcon } from './Icons.jsx';
import { wishes } from '../data/content.js';
import './Wishes.css';

const pad = (value) => String(value).padStart(2, '0');

const WISH_SPARKLES = [
  { left: '5%', top: '13%', size: 17, delay: '0s', dur: '4.2s', tone: 'white' },
  { left: '14%', top: '41%', size: 11, delay: '1.2s', dur: '3.5s', tone: 'gold' },
  { left: '91%', top: '11%', size: 15, delay: '0.6s', dur: '4.6s', tone: 'white' },
  { left: '94%', top: '43%', size: 12, delay: '2s', dur: '3.8s', tone: 'gold' },
  { left: '8%', top: '78%', size: 13, delay: '2.7s', dur: '4.4s', tone: 'white' },
  { left: '88%', top: '84%', size: 16, delay: '1.6s', dur: '3.9s', tone: 'white' },
  { left: '47%', top: '6%', size: 11, delay: '3.1s', dur: '4.8s', tone: 'gold' },
  { left: '63%', top: '90%', size: 10, delay: '0.9s', dur: '4.1s', tone: 'white' },
];

const CONSTELLATION_STARS = [
  [80, 138, 4.2],
  [212, 68, 5.2],
  [336, 152, 3.8],
  [474, 82, 4.8],
  [626, 158, 3.6],
  [806, 76, 5.4],
  [986, 140, 4],
  [1136, 62, 5],
  [1284, 132, 3.8],
  [1384, 74, 4.4],
];

export default function Wishes() {
  return (
    <section id="wishes" className="wishes section" aria-labelledby="wishes-title">
      <div className="wishes__bg" aria-hidden="true">
        <span className="wishes__orb wishes__orb--lilac" />
        <span className="wishes__orb wishes__orb--rose" />
        <span className="wishes__orb wishes__orb--gold" />
        <span className="wishes__moon" />

        <svg
          className="wishes__constellation"
          viewBox="0 0 1440 230"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M80 138 212 68 336 152 474 82 626 158 806 76 986 140 1136 62 1284 132 1384 74"
            stroke="rgba(138, 102, 194, 0.24)"
            strokeWidth="1"
            strokeDasharray="3 8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <g fill="rgba(169, 52, 85, 0.32)">
            {CONSTELLATION_STARS.map(([cx, cy, r], index) => (
              <circle key={index} cx={cx} cy={cy} r={r} />
            ))}
          </g>
        </svg>

        {WISH_SPARKLES.map((sparkle, index) => (
          <SparkleIcon
            key={index}
            className={`wishes__sparkle wishes__sparkle--${sparkle.tone}`}
            style={{
              left: sparkle.left,
              top: sparkle.top,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              animationDelay: sparkle.delay,
              animationDuration: sparkle.dur,
            }}
          />
        ))}
      </div>

      <div className="container">
        <Reveal as="header" className="section-head wishes__head">
          <p className="eyebrow">04 · New Year wishes</p>
          <h2 id="wishes-title">
            365 New Days,{' '}
            <br />
            <em>And I Still Choose You.</em>
          </h2>
          <p>Five little wishes I’m sending into the universe for you, and one for us.</p>
        </Reveal>

        <div className="wishes__grid">
          {wishes.map((wish, index) => (
            <Reveal
              as="article"
              key={wish.title}
              className={`wish wish--${wish.tone}`}
              delay={(index % 3) * 85}
              variant="up"
            >
              <span className="wish__glow" aria-hidden="true" />

              <div className="wish__top">
                <span className="wish__no">Wish {pad(index + 1)}</span>
                <span className="wish__icon" aria-hidden="true">
                  <SparkleIcon />
                </span>
              </div>

              <h3 className="wish__title">{wish.title}</h3>
              <span className="wish__rule" aria-hidden="true" />
              <p className="wish__note">{wish.note}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="wishes__closing" variant="scale">
          <span className="wishes__closing-icon wishes__closing-icon--left" aria-hidden="true">
            <HeartIcon filled={false} />
          </span>

          <p className="wishes__closing-text">
            <span className="wishes__closing-soft">Whatever the year brings,</span>{' '}
            <span className="wishes__closing-strong">
              I hope I get to experience it with you.
            </span>
          </p>

          <span className="wishes__closing-icon wishes__closing-icon--right" aria-hidden="true">
            <HeartIcon />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
