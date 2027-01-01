import Reveal from './Reveal.jsx';
import { HeartIcon } from './Icons.jsx';
import { letterParagraphs, letterSignoff } from '../data/content.js';
import './Letter.css';

function Sprig({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 150 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 140C34 118 54 96 72 68c9-15 20-28 36-42" />
        <path d="M39 111c-12-2-21-10-25-22 13 1 22 9 25 22Z" fill="currentColor" fillOpacity="0.1" />
        <path d="M41 110c11-7 15-17 14-29-11 6-16 15-14 29Z" fill="currentColor" fillOpacity="0.08" />
        <path d="M59 84c-12-1-21-8-26-20 13 0 23 7 26 20Z" fill="currentColor" fillOpacity="0.1" />
        <path d="M61 83c11-7 15-17 15-29-11 6-17 16-15 29Z" fill="currentColor" fillOpacity="0.08" />
        <path d="M78 58c-10-1-18-8-22-18 11 0 19 6 22 18Z" fill="currentColor" fillOpacity="0.1" />
        <path d="M80 57c9-7 13-16 13-27-10 6-15 15-13 27Z" fill="currentColor" fillOpacity="0.08" />
        <path d="M96 34c-7-2-12-6-15-13 7 0 13 5 15 13Z" fill="currentColor" fillOpacity="0.1" />
        <path d="M108 22c4-7 10-11 18-12-2 8-8 12-18 12Z" fill="currentColor" fillOpacity="0.1" />
      </g>
    </svg>
  );
}

export default function Letter() {
  return (
    <section id="letter" className="letter section" aria-labelledby="letter-title">
      <div className="letter__bg" aria-hidden="true">
        <span className="letter__orb letter__orb--lilac" />
        <span className="letter__orb letter__orb--rose" />
        <span className="letter__petal letter__petal--one" />
        <span className="letter__petal letter__petal--two" />
      </div>

      <div className="container">
        <Reveal as="header" className="section-head letter__head">
          <p className="eyebrow">02 · From my heart</p>
          <h2 id="letter-title" className="letter__title">
            A Little Letter <em>For You...</em>
          </h2>
          <p>Some things are too big for a text message, so I wrote them here instead.</p>
        </Reveal>

        <Reveal className="letter__stage" variant="scale">
          <article className="letter__paper" aria-label="A love letter for you">
            <Sprig className="letter__sprig letter__sprig--tl" />
            <Sprig className="letter__sprig letter__sprig--br" />

            <div className="letter__body">
              {letterParagraphs.map((paragraph, index) => {
                const isGreeting = index === 0;
                const isClosing = index === letterParagraphs.length - 1;
                const className = isGreeting
                  ? 'letter__greeting'
                  : isClosing
                    ? 'letter__closing'
                    : 'letter__para';

                return (
                  <Reveal
                    key={index}
                    as="p"
                    className={className}
                    delay={Math.min(index * 45, 180)}
                  >
                    {paragraph}
                  </Reveal>
                );
              })}

              <Reveal as="p" className="letter__signoff" delay={80}>
                {letterSignoff}
              </Reveal>
            </div>

            <span className="letter__seal" aria-hidden="true">
              <span className="letter__seal-ring">
                <HeartIcon />
              </span>
            </span>
          </article>
        </Reveal>

        <Reveal className="letter__sealed" delay={120}>
          <span aria-hidden="true" />
          <em>sealed with love, always</em>
          <span aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
