import { useCallback, useState } from 'react';
import OpeningOverlay from './components/OpeningOverlay.jsx';
import SnowScene from './components/SnowScene.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Memories from './components/Memories.jsx';
import Letter from './components/Letter.jsx';
import Reasons from './components/Reasons.jsx';
import Wishes from './components/Wishes.jsx';
import Finale from './components/Finale.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import { useMusic } from './hooks/useMusic.js';

export default function App() {
  const [entered, setEntered] = useState(false);
  const {
    audioRef,
    status,
    isPlaying,
    notice,
    dismissNotice,
    togglePlay,
    startFromGesture,
  } = useMusic();

  // Called straight from the opening button's click, so the browser still
  // treats the play() call as a user gesture.
  const handleOpen = useCallback(
    (wantsMusic) => {
      startFromGesture(wantsMusic);
    },
    [startFromGesture],
  );

  const handleDone = useCallback(() => {
    setEntered(true);
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <audio ref={audioRef} loop preload="auto" />

      {!entered && <OpeningOverlay onOpen={handleOpen} onDone={handleDone} />}

      {entered && (
        <div className="site">
          <a className="skip-link" href="#main">
            Skip to our story
          </a>

          <SnowScene />

          <Header />

          <main id="main" tabIndex={-1}>
            <Hero />
            <Memories />
            <Letter />
            <Reasons />
            <Wishes />
            <Finale />
          </main>

          <MusicPlayer
            status={status}
            isPlaying={isPlaying}
            notice={notice}
            dismissNotice={dismissNotice}
            togglePlay={togglePlay}
          />
        </div>
      )}
    </>
  );
}
