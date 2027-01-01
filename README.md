# For My Favourite Person ❤️ — Winter Wonderland New Year Surprise

A romantic, single-page New Year surprise built with **React + Vite**. It opens with a
cinematic "Open Your Surprise 💌" screen and unfolds into a Winter Wonderland of real
couple photos, a handwritten letter, flip cards, New Year wishes and a starry finale.

Everything runs in the browser. There is no backend, no analytics and no external
requests at runtime: fonts, icons, photos and snow are all self-hosted or generated
locally.

---

## Quick start

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # preview the production build locally
```

---

## What is inside

| Section | Highlights |
| --- | --- |
| **Opening screen** | Starry plum night, snow, glowing envelope, music toggle, "Open Your Surprise 💌" with a heart-burst transition. |
| **Hero (`#top`)** | CSS snow globe with a beating heart, floating polaroids using real photos, layered snow hills. |
| **Our memories (`#memories`)** | 10 Polaroid-style photos in a scrapbook masonry grid with tape, tilt and hover lift. Click any photo for a full-screen lightbox with keyboard (`Esc`, `←`, `→`), swipe, focus trap and neighbour preloading. |
| **A Little Letter For You... (`#letter`)** | Handwritten letter on stationery paper with a wax seal and progressive paragraph reveal. |
| **Things I Love About You ❤️ (`#reasons`)** | Six interactive 3D flip cards with icons and a heart burst when opened. |
| **365 New Days, And I Still Choose You. (`#wishes`)** | Five glass wish cards with stars/constellation and the closing line "Whatever the year brings, I hope I get to experience it with you." |
| **Finale (`#finale`)** | Dark plum night, large beating SVG heart with orbiting hearts, rings and sparkles, the exact final message, and the "One More Hug? 🥹" button that triggers a rising heart shower and reveals "Sending you the biggest hug and a million kisses! 💋❤️". |
| **Everywhere** | Global canvas snow + rose petals + sparkles, glass header with scroll progress, floating glass music player with visualiser, skip link, reduced-motion support. |

---

## 1. Adding or changing photos

The site ships with 10 real photos from `C:\Users\Admin\OneDrive\Desktop\photo`,
optimised to WebP. The originals were not modified.

- Optimised gallery images live in `src/assets/photos/` (about 1.4 MB in total).
- Captions, alt text, order and tilt live in `src/data/photos.js`.
- Two photos are also reused in the Hero collage: `photos[0]` and `photos[1]`.

To add or replace a memory:

1. Resize/crop your image to roughly 900–1400 px on the long side and save as WebP
   (or JPG/PNG). Keep the file size under ~250 KB if you can.
2. Put the file in `src/assets/photos/`.
3. Import it at the top of `src/data/photos.js` and add an entry:

```js
import ourNewPhoto from '../assets/photos/11-our-new-photo.webp';

// inside the photos array:
{
  id: 'our-new-photo',
  src: ourNewPhoto,
  width: 1050,
  height: 1400,          // real pixel size keeps the layout from jumping
  alt: 'Short description for screen readers',
  caption: 'A sweet handwritten-style caption.',
  tilt: -1.6,            // between about -2.5 and 2.5 degrees
  tape: 'rose',          // 'rose' | 'lavender' | 'gold'
},
```

4. Save. The gallery, numbering (`№ 01`…), lightbox and Hero collage update automatically.

To remove a photo, delete its entry from `photos.js`; the imports are cleaned up by the
build (unused assets are not shipped).

Original source photos kept untouched: `C:\Users\Admin\OneDrive\Desktop\photo` (13 files;
solo portraits and an edited variant were deliberately left out of the site).

Current gallery mapping:

| Site file | Source photo |
| --- | --- |
| `01-hand-in-hand.webp` | `IMG-20250504-WA0004.jpg` |
| `02-favourite-selfie.webp` | `IMG_20241221_150057.jpg` |
| `03-that-look.webp` | `IMG_20241221_153927.jpg` |
| `04-hands-and-rings.webp` | `IMG_20250412_104912.jpg` |
| `05-foreheads-together.webp` | `WhatsApp Image 2026-12-31 at 8.57.00 PM.jpeg` (black bars trimmed) |
| `06-golden-hour.webp` | `WhatsApp Image 2026-12-31 at 8.57.01 PM.jpeg` |
| `07-lollipop-night.webp` | `WhatsApp Image 2026-12-31 at 8.57.04 PM.jpeg` |
| `08-standing-together.webp` | `WhatsApp Image 2026-12-31 at 8.57.04 PM (1).jpeg` |
| `09-camcorder-hands.webp` | `WhatsApp Image 2026-12-31 at 8.57.06 PM (1).jpeg` (black bars trimmed) |
| `10-always-holding-on.webp` | `WhatsApp Image 2026-12-31 at 8.57.06 PM.jpeg` (cropped) |

---

## 2. The song — "I Think They Call This Love"

The site plays **"I Think They Call This Love"** (Matthew Ifield cover) from:

```
public/audio/i-think-they-call-this-love.mp3
```

The background song was supplied by the site owner from their local copy. It is included
in the project and copied into `dist/audio/` on every build. Make sure you have the right
to use this recording, especially if you host the site publicly.

To replace it with a different copy:

1. Overwrite `public/audio/i-think-they-call-this-love.mp3` (keep the lowercase name).
2. Run `npm run dev` or rebuild with `npm run build`. Vite copies it into `dist/audio/`.
3. To change the artist name shown in the music pill, edit `src/components/MusicPlayer.jsx`.

How it behaves:

- **Opening screen:** the "Play I Think They Call This Love" switch is ON by default.
  Clicking "Open Your Surprise 💌" starts the song inside that click, so browsers accept
  it as a user gesture. The song loops at 62% volume.
- **Floating music button:** bottom-right glass pill with a spinning record, play/pause
  control and animated equaliser bars. Bars only move while audio is truly playing.
- **Missing file:** the button shows a dismissible notice explaining exactly where to put
  `i-think-they-call-this-love.mp3`. Playback is never faked.
- **Autoplay blocked:** if a browser still refuses playback, the notice asks the visitor
  to tap the music button, which is always visible.

Details and how to use a different file name/format: see `public/audio/README.md`.

If you host the site publicly, remember that streaming a commercial song publicly is a
separate licensing matter — this project is intended as a private, personal gift.

---

## 3. Changing the words

All copy lives in two files:

- `src/data/content.js` — the 10 letter paragraphs, sign-off, six reasons (title, teaser,
  note, icon, colour tone) and five wishes (title, note, tone).
- `src/data/photos.js` — photo captions and alt text.

Section headings and the fixed opening/finale lines live in their component files under
`src/components/` (`OpeningOverlay.jsx`, `Hero.jsx`, `Memories.jsx`, `Letter.jsx`,
`Reasons.jsx`, `Wishes.jsx`, `Finale.jsx`).

---

## 4. Build and deploy

```bash
npm run build
```

The static site is written to `dist/`. Because `vite.config.js` sets `base: './'`, the
same `dist/` folder works at a domain root, in a sub-folder, or on any static host.
Upload the **contents** of `dist/` (including
`dist/audio/i-think-they-call-this-love.mp3` once you have added it).

Common hosts:

- **Netlify:** drag `dist/` into the dashboard, or connect the repo with build command
  `npm run build` and publish directory `dist`.
- **Vercel:** import the repo; framework preset Vite; output directory `dist`.
- **Cloudflare Pages:** build command `npm run build`; output directory `dist`.
- **GitHub Pages:** run `npm run build`, then publish the contents of `dist/` to your
  Pages branch (or use `actions/deploy-pages`). Relative paths handle the
  `/<repo-name>/` sub-folder automatically.
- **Any shared hosting / cPanel:** upload the contents of `dist/` to `public_html` or a
  sub-folder via FTP.

Deployment checklist:

- [x] `public/audio/i-think-they-call-this-love.mp3` added (7.9 MB, 3:16)
- [ ] `npm run build` finishes with no errors
- [ ] Open the preview/deployed page, click "Open Your Surprise 💌", test music, gallery
      lightbox, reason cards and the hug button

---

## 5. Project structure

```
new-year-surprise/
├─ index.html
├─ vite.config.js
├─ public/
│  ├─ favicon.svg
│  └─ audio/                   ← background song MP3 + audio notes
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx                  ← opening overlay → site, audio element, section order
│  ├─ assets/
│  │  ├─ fonts/                ← self-hosted woff2 (Google Fonts, SIL OFL)
│  │  └─ photos/               ← 10 optimised WebP memories
│  ├─ data/
│  │  ├─ content.js            ← letter, reasons, wishes copy
│  │  └─ photos.js             ← gallery entries: imports, captions, tilt, tape
│  ├─ hooks/
│  │  ├─ useMusic.js           ← audio probe, play/pause, notices
│  │  └─ useReveal.js          ← IntersectionObserver scroll reveal
│  ├─ styles/index.css         ← fonts, design tokens, reset, shared buttons
│  └─ components/
│     ├─ OpeningOverlay.jsx/.css
│     ├─ SnowScene.jsx/.css    ← canvas snow, petals, sparkles
│     ├─ Header.jsx/.css       ← glass nav + scroll progress
│     ├─ Hero.jsx/.css
│     ├─ Memories.jsx/.css     ← polaroid gallery
│     ├─ Lightbox.jsx/.css     ← accessible full-screen viewer
│     ├─ Letter.jsx/.css
│     ├─ Reasons.jsx/.css      ← flip cards
│     ├─ Wishes.jsx/.css
│     ├─ Finale.jsx/.css       ← heart, hug button, heart shower, footer
│     ├─ MusicPlayer.jsx/.css
│     ├─ Reveal.jsx
│     └─ Icons.jsx
└─ package.json
```

Dependencies are deliberately minimal: `react`, `react-dom`, `vite` and
`@vitejs/plugin-react`. No animation, UI or icon libraries.

---

## 6. Accessibility, performance and motion

- Semantic landmarks, skip link, labelled sections, alt text on every gallery photo
  (decorative images use empty alt), visible focus styles.
- Lightbox is a modal dialog with `Esc` / arrow keys, focus trap, focus restoration and
  scroll lock.
- Flip cards are buttons with `aria-pressed`; the hug message sits in a polite live region.
- `prefers-reduced-motion: reduce` disables the canvas animation, orbit/beat effects,
  heart shower and smooth scrolling while keeping all content visible.
- Photos are WebP, lazy-loaded in the gallery with width/height set; fonts are self-hosted
  with `font-display: swap`; the audio probe avoids a console 404 when the song is absent.
- Runtime external requests: none.

---

## 7. Troubleshooting

- **No music / notice says the song isn't uploaded** — confirm the file is exactly
  `public/audio/i-think-they-call-this-love.mp3`, restart `npm run dev`, and hard-refresh.
  After a production build, confirm `dist/audio/i-think-they-call-this-love.mp3` exists.
- **Music button does nothing / browser blocked autoplay** — tap the floating music pill
  once; the song should start. Check the system/browser tab is not muted.
- **Assets missing after deploying to a sub-folder** — keep `base: './'` in
  `vite.config.js` and upload the contents of `dist/` (not the project root).
- **Photos look rotated on phones** — the supplied WebPs are already upright; if you add
  new ones, export them with orientation applied.
- **Want to test playback without the real song?** Temporarily place any short royalty-free
  audio clip you own at `public/audio/i-think-they-call-this-love.mp3` to verify
  play/pause, then replace it with your licensed copy of "I Think They Call This Love".

Made with love. Happy New Year. ❤️
