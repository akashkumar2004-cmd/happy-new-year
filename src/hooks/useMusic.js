import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * The site looks for "I Think They Call This Love" at
 * public/audio/i-think-they-call-this-love.mp3.
 * With Vite's relative base this resolves correctly in dev and in a static build.
 */
export const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/i-think-they-call-this-love.mp3`;

const NOTICE_DURATION = 9000;

/**
 * Owns the single <audio> element for the whole experience.
 *
 * It never fakes playback. Before pointing <audio> at the file it sends a tiny
 * HEAD request, so a missing placeholder turns into a clear, dismissible notice
 * instead of a noisy console 404. If the file exists, playback is attempted
 * synchronously from the "Open Your Surprise" click (a real user gesture).
 */
export function useMusic() {
  const audioRef = useRef(null);
  const [status, setStatus] = useState('loading'); // loading | ready | missing
  const [isPlaying, setIsPlaying] = useState(false);
  const [notice, setNotice] = useState(null); // 'missing' | 'blocked' | null
  const statusRef = useRef('loading');
  const sourceReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);

  const updateStatus = useCallback((next) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const dismissNotice = useCallback(() => setNotice(null), []);

  const attemptPlay = useCallback(
    async ({ fromGesture = true } = {}) => {
      const audio = audioRef.current;
      if (!audio) return false;

      if (statusRef.current === 'missing') {
        if (fromGesture) setNotice('missing');
        return false;
      }

      if (!sourceReadyRef.current) {
        // The availability probe is still running; play as soon as it wins.
        pendingPlayRef.current = true;
        return false;
      }

      try {
        await audio.play();
        return true;
      } catch (error) {
        const name = error && error.name ? error.name : '';
        if (name === 'NotSupportedError') {
          updateStatus('missing');
          if (fromGesture) setNotice('missing');
        } else if (name === 'NotAllowedError') {
          if (fromGesture) setNotice('blocked');
        } else if (name !== 'AbortError' && fromGesture) {
          setNotice('blocked');
        }
        return false;
      }
    },
    [updateStatus],
  );

  // Check whether the placeholder has been filled before loading any audio.
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const probe = async () => {
      try {
        const response = await fetch(AUDIO_SRC, {
          method: 'HEAD',
          signal: controller.signal,
          cache: 'no-store',
        });
        if (cancelled) return;

        const type = (response.headers.get('content-type') || '').toLowerCase();
        if (!response.ok || type.includes('text/html')) {
          updateStatus('missing');
          if (pendingPlayRef.current) {
            pendingPlayRef.current = false;
            setNotice('missing');
          }
          return;
        }

        const audio = audioRef.current;
        if (!audio) return;

        sourceReadyRef.current = true;
        audio.src = AUDIO_SRC;
        audio.load();

        if (pendingPlayRef.current) {
          pendingPlayRef.current = false;
          attemptPlay({ fromGesture: true });
        }
      } catch (error) {
        if (cancelled || (error && error.name === 'AbortError')) return;
        updateStatus('missing');
      }
    };

    probe();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [attemptPlay, updateStatus]);

  // Wire the media element's real events to React state.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.62;

    const handleReady = () => {
      if (statusRef.current !== 'missing') updateStatus('ready');
    };
    const handleError = () => {
      // Ignore errors fired before a source was assigned.
      if (!sourceReadyRef.current) return;
      updateStatus('missing');
      setIsPlaying(false);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', handleReady);
    audio.addEventListener('canplay', handleReady);
    audio.addEventListener('error', handleError);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('playing', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handlePause);

    return () => {
      audio.removeEventListener('loadedmetadata', handleReady);
      audio.removeEventListener('canplay', handleReady);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('playing', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handlePause);
    };
  }, [updateStatus]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(null), NOTICE_DURATION);
    return () => window.clearTimeout(timer);
  }, [notice]);

  /**
   * Called synchronously from the "Open Your Surprise" click. Failures stay
   * silent here; the floating player explains what to do if needed.
   */
  const startFromGesture = useCallback(
    (wantsMusic) => {
      if (wantsMusic) attemptPlay({ fromGesture: false });
    },
    [attemptPlay],
  );

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (statusRef.current === 'missing') {
      setNotice('missing');
      return;
    }

    if (!audio.paused) {
      audio.pause();
      return;
    }

    await attemptPlay({ fromGesture: true });
  }, [attemptPlay]);

  return {
    audioRef,
    audioSrc: AUDIO_SRC,
    status,
    isPlaying,
    notice,
    dismissNotice,
    togglePlay,
    startFromGesture,
  };
}
