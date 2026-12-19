import { asset } from './assets.js';

// Background photo of her behind each page (keys match the ids in site.js).
// Any photo in public/assets/photos/ works: change the filename to swap it.
// `focus` is the CSS object-position: which part of the photo stays in view.
const photo = (name) => asset(`photos/originals/${name}`);

export const backgrounds = {
  opening: { src: photo('WhatsApp Image 2026-12-15 at 8.38.42 PM.jpeg'), focus: '50% 30%' },
  quiz: { src: photo('WhatsApp Image 2026-12-15 at 8.36.03 PM.jpeg'), focus: '50% 20%' },
  gallery: { src: photo('WhatsApp Image 2026-12-15 at 7.56.53 PM (1).jpeg'), focus: '40% 25%' },
  voice: { src: photo('WhatsApp Image 2026-12-15 at 7.56.54 PM.jpeg'), focus: '60% 25%' },
  timeline: { src: photo('WhatsApp Image 2026-12-14 at 11.39.20 PM.jpeg'), focus: '55% 40%' },
  gifts: { src: photo('WhatsApp Image 2026-12-15 at 8.34.24 PM.jpeg'), focus: '78% 40%' },
  letter: { src: photo('WhatsApp Image 2026-12-14 at 11.39.20 PM (1).jpeg'), focus: '45% 45%' },
};
