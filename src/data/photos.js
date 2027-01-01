import handInHand from '../assets/photos/01-hand-in-hand.webp';
import favouriteSelfie from '../assets/photos/02-favourite-selfie.webp';
import thatLook from '../assets/photos/03-that-look.webp';
import handsAndRings from '../assets/photos/04-hands-and-rings.webp';
import foreheadsTogether from '../assets/photos/05-foreheads-together.webp';
import goldenHour from '../assets/photos/06-golden-hour.webp';
import lollipopNight from '../assets/photos/07-lollipop-night.webp';
import standingTogether from '../assets/photos/08-standing-together.webp';
import camcorderHands from '../assets/photos/09-camcorder-hands.webp';
import alwaysHoldingOn from '../assets/photos/10-always-holding-on.webp';

/**
 * Gallery memories, in display order.
 *
 * To add or replace a memory:
 *   1. Put your optimised image in src/assets/photos/ (WebP or JPG recommended).
 *   2. Import it at the top of this file and add an entry below.
 *   3. Keep width/height accurate so the layout never jumps while loading.
 */
export const photos = [
  {
    id: 'hand-in-hand',
    src: handInHand,
    width: 960,
    height: 1280,
    alt: 'Holding hands while walking together along a tree-lined path',
    caption: 'Every path feels like home with your hand in mine.',
    tilt: -2.2,
    tape: 'rose',
  },
  {
    id: 'favourite-selfie',
    src: favouriteSelfie,
    width: 1400,
    height: 1050,
    alt: 'Smiling together for a selfie outdoors',
    caption: 'My favourite selfie with my favourite person.',
    tilt: 1.5,
    tape: 'lavender',
  },
  {
    id: 'that-look',
    src: thatLook,
    width: 1400,
    height: 1050,
    alt: 'A candid moment together by a fence',
    caption: 'The way you look at me still gives me butterflies.',
    tilt: -1.3,
    tape: 'gold',
  },
  {
    id: 'hands-and-rings',
    src: handsAndRings,
    width: 1050,
    height: 1400,
    alt: 'Our hands resting together, showing rings',
    caption: 'Hands that fit like they were always meant to.',
    tilt: 1.9,
    tape: 'rose',
  },
  {
    id: 'foreheads-together',
    src: foreheadsTogether,
    width: 738,
    height: 814,
    alt: 'Foreheads touching in a close, quiet moment',
    caption: 'In your arms is my favourite place in the world.',
    tilt: -1.5,
    tape: 'lavender',
  },
  {
    id: 'golden-hour',
    src: goldenHour,
    width: 1001,
    height: 1269,
    alt: 'Sitting close together in warm golden-hour light',
    caption: 'Golden hour has nothing on you.',
    tilt: 1.7,
    tape: 'gold',
  },
  {
    id: 'lollipop-night',
    src: lollipopNight,
    width: 1050,
    height: 1400,
    alt: 'Sharing a silly nighttime moment with a lollipop',
    caption: 'Silly little moments I’ll treasure forever.',
    tilt: -1.8,
    tape: 'rose',
  },
  {
    id: 'standing-together',
    src: standingTogether,
    width: 1050,
    height: 1400,
    alt: 'Standing together outdoors, laughing',
    caption: 'With you, ordinary days feel like magic.',
    tilt: 1.4,
    tape: 'lavender',
  },
  {
    id: 'camcorder-hands',
    src: camcorderHands,
    width: 899,
    height: 679,
    alt: 'Holding hands with rings, framed like a camcorder memory',
    caption: 'My favourite story is the one we’re writing together.',
    tilt: -1.2,
    tape: 'gold',
  },
  {
    id: 'always-holding-on',
    src: alwaysHoldingOn,
    width: 899,
    height: 1124,
    alt: 'Black-and-white close-up of our hands holding each other',
    caption: 'Wherever life takes us, I’ll always hold on to you.',
    tilt: 1.8,
    tape: 'rose',
  },
];
