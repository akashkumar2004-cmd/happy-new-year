import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, HeartIcon } from './Icons.jsx';
import './Lightbox.css';

const pad = (value) => String(value).padStart(2, '0');

/**
 * Accessible full-screen photo viewer.
 * Keyboard: Esc closes, ← / → move between memories, Tab stays inside the dialog.
 * Touch: swipe left / right. Clicking the empty backdrop closes it.
 */
export default function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const pointerStartRef = useRef(null);
  const photo = photos[index];
  const total = photos.length;

  // Lock the page, focus the close button, and restore both on unmount.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, []);

  // Keyboard controls + simple focus trap.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
        return;
      }
      if (event.key === 'Tab') {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = Array.from(dialog.querySelectorAll('button:not([disabled])'));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const activeElement = document.activeElement;

        if (event.shiftKey) {
          if (activeElement === first || !dialog.contains(activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (activeElement === last || !dialog.contains(activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  // Warm the neighbouring photos so next / previous feels instant.
  useEffect(() => {
    if (total < 2) return;
    [photos[(index + 1) % total], photos[(index - 1 + total) % total]].forEach((item) => {
      const preloader = new Image();
      preloader.src = item.src;
    });
  }, [index, photos, total]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget || event.currentTarget === event.target) {
      onClose();
    }
  };

  const handleStageClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) > 46 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      if (deltaX < 0) onNext();
      else onPrev();
    }
  };

  return createPortal(
    <div
      className="lightbox"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer — memory ${index + 1} of ${total}`}
      onClick={handleBackdropClick}
    >
      <div className="lightbox__bar">
        <span className="lightbox__brand">
          <HeartIcon />
          Our memories
        </span>

        <span className="lightbox__count" aria-live="polite">
          <strong>{pad(index + 1)}</strong>
          <span>/</span>
          {pad(total)}
        </span>

        <button
          ref={closeRef}
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close photo viewer"
        >
          <CloseIcon />
        </button>
      </div>

      <div
        className="lightbox__stage"
        onClick={handleStageClick}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={onPrev}
          aria-label="Previous memory"
        >
          <ArrowLeftIcon />
        </button>

        <figure className="lightbox__figure" key={photo.id}>
          <div className="lightbox__photo">
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              draggable="false"
            />
          </div>

          <figcaption className="lightbox__caption">
            <span className="lightbox__caption-mark" aria-hidden="true">
              “
            </span>
            <span>{photo.caption}</span>
            <span className="lightbox__caption-mark" aria-hidden="true">
              ”
            </span>
          </figcaption>
        </figure>

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={onNext}
          aria-label="Next memory"
        >
          <ArrowRightIcon />
        </button>
      </div>

      <p className="lightbox__hint" aria-hidden="true">
        <span className="lightbox__hint-group">
          <kbd className="lightbox__kbd lightbox__kbd--icon">
            <ArrowLeftIcon />
          </kbd>
          <kbd className="lightbox__kbd lightbox__kbd--icon">
            <ArrowRightIcon />
          </kbd>
          <span>wander through our memories</span>
        </span>
        <span className="lightbox__hint-group">
          <kbd className="lightbox__kbd">Esc</kbd>
          <span>close</span>
        </span>
      </p>
    </div>,
    document.body,
  );
}
