import { useEffect, useState } from 'react';
import { HeartIcon } from './Icons.jsx';
import './Header.css';

const NAV_ITEMS = [
  { id: 'memories', label: 'Memories' },
  { id: 'letter', label: 'Letter' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'wishes', label: 'Wishes' },
  { id: 'finale', label: 'Finale', highlight: true },
];

/**
 * Floating glass navigation, a thin reading-progress bar and active-section
 * highlighting. On small screens only the brand and the "Finale" shortcut stay.
 */
export default function Header() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? window.scrollY / max : 0;
      setProgress(Math.min(1, Math.max(0, next)));
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const ids = ['top', ...NAV_ITEMS.map((item) => item.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === 'top' ? '' : entry.target.id);
          }
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#top" aria-label="Us, Always — back to the top">
            <span className="brand__mark" aria-hidden="true">
              <HeartIcon />
            </span>
            <span className="brand__name">Us, Always</span>
          </a>

          <nav className="site-nav" aria-label="Sections of this surprise">
            {NAV_ITEMS.map((item) =>
              item.highlight ? (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`site-nav__link site-nav__link--pill ${active === item.id ? 'is-active' : ''}`}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  <span>{item.label}</span>
                  <HeartIcon className="site-nav__heart" />
                </a>
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`site-nav__link ${active === item.id ? 'is-active' : ''}`}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </div>
      </header>
    </>
  );
}
