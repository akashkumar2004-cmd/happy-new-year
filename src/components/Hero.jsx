import { ArrowDownIcon, HeartIcon, SparkleIcon } from './Icons.jsx';
import { photos } from '../data/photos.js';
import './Hero.css';

const GLOBE_SNOW = [
  { left: '16%', size: 4, dur: '7.2s', delay: '-0.8s', drift: '16px' },
  { left: '28%', size: 3, dur: '8.6s', delay: '-4.2s', drift: '-12px' },
  { left: '40%', size: 5, dur: '6.4s', delay: '-2.3s', drift: '22px' },
  { left: '52%', size: 3, dur: '9.1s', delay: '-5.8s', drift: '-18px' },
  { left: '63%', size: 4.5, dur: '7.6s', delay: '-3.1s', drift: '14px' },
  { left: '74%', size: 3, dur: '8.2s', delay: '-6.4s', drift: '-20px' },
  { left: '84%', size: 4, dur: '6.9s', delay: '-1.6s', drift: '10px' },
  { left: '22%', size: 2.6, dur: '9.4s', delay: '-7.2s', drift: '10px' },
  { left: '46%', size: 2.6, dur: '8.8s', delay: '-0.4s', drift: '-8px' },
  { left: '69%', size: 2.4, dur: '7.9s', delay: '-4.9s', drift: '12px' },
  { left: '91%', size: 3, dur: '9.6s', delay: '-2.7s', drift: '-10px' },
  { left: '8%', size: 2.8, dur: '8.4s', delay: '-5.3s', drift: '18px' },
];

const HERO_SPARKLES = [
  { left: '6%', top: '18%', size: 18, delay: '0s', dur: '3.8s' },
  { left: '92%', top: '14%', size: 13, delay: '1.1s', dur: '4.6s' },
  { left: '48%', top: '8%', size: 10, delay: '2.2s', dur: '3.4s' },
  { left: '88%', top: '56%', size: 17, delay: '0.6s', dur: '4.2s' },
  { left: '3%', top: '64%', size: 12, delay: '1.8s', dur: '3.9s' },
  { left: '58%', top: '88%', size: 11, delay: '2.6s', dur: '4.8s' },
  { left: '40%', top: '30%', size: 9, delay: '1.4s', dur: '4.1s' },
];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__orb hero__orb--rose" />
        <span className="hero__orb hero__orb--lilac" />
        <span className="hero__orb hero__orb--peach" />

        {HERO_SPARKLES.map((sparkle, index) => (
          <SparkleIcon
            key={index}
            className="hero__sparkle"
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

        <div className="hero__hills">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="none">
            <path
              d="M0 165C240 95 430 205 720 150C980 100 1180 185 1440 120V320H0V165Z"
              fill="#e4d8fb"
              fillOpacity="0.72"
            />
            <path
              d="M0 220C260 160 520 250 820 200C1080 160 1260 230 1440 190V320H0V220Z"
              fill="#f7ecf8"
              fillOpacity="0.94"
            />
            <path
              d="M0 268C320 220 560 288 900 254C1120 232 1300 260 1440 250V320H0V268Z"
              fill="#fffaf7"
            />
          </svg>
        </div>
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__badge">
            <SparkleIcon />
            A new chapter · 2027
          </p>

          <p className="hero__script">
            Happy New Year, my love
            <HeartIcon />
          </p>

          <h1 id="hero-title" className="hero__title">
            A whole new year,{' '}
            <br />
            and my favourite person{' '}
            <br />
            is still <em>you.</em>
          </h1>

          <p className="hero__lead">
            I made you a little world of memories, reasons and wishes — every piece of
            it is a piece of my heart.
          </p>

          <div className="hero__actions">
            <a href="#memories" className="btn btn--primary">
              Walk down memory lane
              <ArrowDownIcon />
            </a>
            <a href="#letter" className="btn btn--ghost">
              Read my letter
              <HeartIcon />
            </a>
          </div>

          <p className="hero__note">
            <HeartIcon />
            Made with love, just for you
          </p>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__globe-wrap">
            <span className="hero__globe-glow" />

            <div className="globe">
              <span className="globe__bokeh globe__bokeh--1" />
              <span className="globe__bokeh globe__bokeh--2" />
              <span className="globe__bokeh globe__bokeh--3" />
              <span className="globe__drift" />

              <span className="globe__snow">
                {GLOBE_SNOW.map((flake, index) => (
                  <i
                    key={index}
                    style={{
                      left: flake.left,
                      width: `${flake.size}px`,
                      height: `${flake.size}px`,
                      '--dur': flake.dur,
                      '--delay': flake.delay,
                      '--drift': flake.drift,
                    }}
                  />
                ))}
              </span>

              <svg className="globe__heart" viewBox="0 0 200 180" fill="none">
                <defs>
                  <linearGradient
                    id="globeHeartGrad"
                    x1="34"
                    y1="22"
                    x2="164"
                    y2="164"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#ffc6d4" />
                    <stop offset="0.38" stopColor="#f47f9b" />
                    <stop offset="0.75" stopColor="#d24f71" />
                    <stop offset="1" stopColor="#a93455" />
                  </linearGradient>
                  <radialGradient
                    id="globeHeartShine"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientTransform="translate(68 52) rotate(48) scale(52 40)"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#ffffff" stopOpacity="0.66" />
                    <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <path
                  d="M100 170C46 130 18 99 18 65C18 39 38 20 63 20C78 20 91 27 100 40C109 27 122 20 137 20C162 20 182 39 182 65C182 99 154 130 100 170Z"
                  fill="url(#globeHeartGrad)"
                />
                <path
                  d="M100 170C46 130 18 99 18 65C18 39 38 20 63 20C78 20 91 27 100 40C109 27 122 20 137 20C162 20 182 39 182 65C182 99 154 130 100 170Z"
                  fill="url(#globeHeartShine)"
                />
                <path
                  d="M45 58C49 41 64 33 80 37"
                  stroke="#ffffff"
                  strokeOpacity="0.58"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>

              <span className="globe__shine" />
              <span className="globe__rim" />
            </div>

            <div className="globe__base">
              <span className="globe__plate">us, always</span>
            </div>
          </div>

          <figure className="hero__polaroid hero__polaroid--one">
            <span className="hero__tape" />
            <img
              src={photos[1].src}
              alt=""
              width={photos[1].width}
              height={photos[1].height}
              loading="eager"
              decoding="async"
              draggable="false"
            />
            <figcaption>you + me</figcaption>
          </figure>

          <figure className="hero__polaroid hero__polaroid--two">
            <span className="hero__tape" />
            <img
              src={photos[0].src}
              alt=""
              width={photos[0].width}
              height={photos[0].height}
              loading="eager"
              decoding="async"
              draggable="false"
            />
          </figure>

          <span className="hero__chip hero__chip--one">
            <HeartIcon />
            my favourite hello
          </span>
          <span className="hero__chip hero__chip--two">
            <SparkleIcon />
            forever my person
          </span>
        </div>
      </div>

      <a className="hero__scroll" href="#memories" aria-label="Scroll down to our memories">
        <span className="hero__scroll-text">scroll for a little more love</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-dot" />
        </span>
      </a>
    </section>
  );
}
