import { useCallback, useState } from 'react';
import Reveal from './Reveal.jsx';
import Lightbox from './Lightbox.jsx';
import { ExpandIcon, HeartIcon } from './Icons.jsx';
import { photos } from '../data/photos.js';
import './Memories.css';

const pad = (value) => String(value).padStart(2, '0');

export default function Memories() {
  const [activeIndex, setActiveIndex] = useState(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % photos.length,
    );
  }, []);
  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current - 1 + photos.length) % photos.length,
    );
  }, []);

  return (
    <section id="memories" className="memories section" aria-labelledby="memories-title">
      <div className="memories__bg" aria-hidden="true">
        <span className="memories__blob memories__blob--rose" />
        <span className="memories__blob memories__blob--lilac" />
        <span className="memories__dotted" />
      </div>

      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">01 · Our memories</p>
          <h2 id="memories-title">
            A thousand moments,
            <br />
            <em>one favourite person.</em>
          </h2>
          <p>
            Every photograph here is a page from my favourite story — ours. Tap one to
            hold it a little closer.
          </p>
        </Reveal>

        <div className="gallery">
          {photos.map((photo, index) => (
            <Reveal
              key={photo.id}
              className="gallery__item"
              delay={(index % 3) * 90}
              variant="up"
            >
              <button
                type="button"
                className={`polaroid polaroid--tape-${photo.tape}`}
                style={{ '--tilt': `${photo.tilt}deg` }}
                onClick={() => setActiveIndex(index)}
                aria-label={`Open memory ${index + 1} of ${photos.length}: ${photo.caption}`}
              >
                <span className="polaroid__tape" aria-hidden="true" />

                <span
                  className="polaroid__img-wrap"
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                  <span className="polaroid__expand" aria-hidden="true">
                    <ExpandIcon />
                  </span>
                </span>

                <span className="polaroid__caption">{photo.caption}</span>

                <span className="polaroid__meta" aria-hidden="true">
                  <span className="polaroid__no">№ {pad(index + 1)}</span>
                  <HeartIcon className="polaroid__heart" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="memories__foot" delay={80}>
          <p>
            <HeartIcon />
            and a thousand more moments to come…
          </p>
        </Reveal>
      </div>

      {activeIndex !== null && (
        <Lightbox
          photos={photos}
          index={activeIndex}
          onClose={closeLightbox}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </section>
  );
}
