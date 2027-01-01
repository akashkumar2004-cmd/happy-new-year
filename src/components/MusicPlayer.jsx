import { CloseIcon, PauseIcon, PlayIcon } from './Icons.jsx';
import './MusicPlayer.css';

const BARS = [0, 1, 2, 3, 4];

/**
 * Floating music pill with a spinning record, play/pause control and an
 * equaliser that only moves while the song is genuinely playing.
 */
export default function MusicPlayer({
  status,
  isPlaying,
  notice,
  dismissNotice,
  togglePlay,
}) {
  const label = isPlaying
    ? 'Pause I Think They Call This Love'
    : 'Play I Think They Call This Love';
  const missing = status === 'missing';

  return (
    <div className="music-dock">
      {notice && (
        <div className="music-notice" role="status" aria-live="polite">
          <p className="music-notice__text">
            {notice === 'missing' ? (
              <>
                Our song isn’t uploaded yet. Add your legally obtained{' '}
                <strong>i-think-they-call-this-love.mp3</strong> to{' '}
                <code>public/audio/</code> and rebuild to hear it.
              </>
            ) : (
              <>
                Your browser held the music back. Tap the music button to start{' '}
                <strong>I Think They Call This Love</strong>.
              </>
            )}
          </p>
          <button
            type="button"
            className="music-notice__close"
            onClick={dismissNotice}
            aria-label="Dismiss music message"
          >
            <CloseIcon />
          </button>
        </div>
      )}

      <button
        type="button"
        className={`music-player ${isPlaying ? 'is-playing' : ''} ${missing ? 'is-missing' : ''}`}
        onClick={togglePlay}
        aria-label={label}
        aria-pressed={isPlaying}
        title={
          missing
            ? 'Music file not added yet'
            : 'I Think They Call This Love — Matthew Ifield cover'
        }
      >
        <span className="music-player__disc" aria-hidden="true">
          <span className="music-player__disc-rotor" />
          <span className="music-player__icon">
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </span>
        </span>

        <span className="music-player__text" aria-hidden="true">
          <span className="music-player__title">I Think They Call This Love</span>
          <span className="music-player__artist">Matthew Ifield · our song</span>
        </span>

        <span className="music-player__bars" aria-hidden="true">
          {BARS.map((bar) => (
            <span key={bar} style={{ '--i': bar }} />
          ))}
        </span>
      </button>
    </div>
  );
}
