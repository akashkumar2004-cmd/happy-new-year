# Background song — "I Think They Call This Love" (Matthew Ifield cover)

The website plays **"I Think They Call This Love"** (Matthew Ifield cover) from a single
file in this folder:

```
public/audio/i-think-they-call-this-love.mp3
```

The MP3 was supplied by the site owner from their local copy and is included in the
project. Make sure you have the right to use this recording, especially if you host the
site publicly.

## Replacing or updating the song

1. Overwrite `public/audio/i-think-they-call-this-love.mp3` (keep the lowercase name).
2. Rebuild (`npm run build`), or let the dev server pick up the change (`npm run dev`).

Vite copies everything in `public/` into the build output, so the file is served at
`audio/i-think-they-call-this-love.mp3` next to the built page.

## How the site behaves

- On the opening screen, the **Play "I Think They Call This Love"** switch is on by
  default. When the visitor clicks **Open Your Surprise 💌**, playback starts inside that
  click, which browsers allow as a user gesture.
- The song loops, plays at 62% volume, and the equaliser bars and spinning record only
  animate while audio is genuinely playing.
- If a browser blocks playback (for example, strict autoplay settings), the notice asks
  the visitor to tap the floating music button to start the song.
- If the file is missing, the floating music button shows a clear, dismissible notice:
  *"Our song isn't uploaded yet. Add your legally obtained
  i-think-they-call-this-love.mp3 to public/audio/ and rebuild to hear it."* It never
  fakes playback.

## Using a different file name or format

Open `src/hooks/useMusic.js` and change `AUDIO_SRC` to point at your file, for example:

```js
export const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/our-song.m4a`;
```

Then put that file in this folder instead.
