import { asset } from './assets.js';

// Background illustration for each page (keys match the ids in site.js).
// The files are painted versions of photos in public/assets/photos/originals,
// made by scripts/make-illustrations.py. Swap any path for another image.
// `focus` is the CSS object-position: which part of the picture to keep in view.
export const illustrations = {
  opening: { src: asset('illustrations/opening.jpg'), focus: '50% 30%' },
  quiz: { src: asset('illustrations/quiz.jpg'), focus: '50% 20%' },
  gallery: { src: asset('illustrations/gallery.jpg'), focus: '40% 25%' },
  voice: { src: asset('illustrations/voice.jpg'), focus: '60% 25%' },
  timeline: { src: asset('illustrations/timeline.jpg'), focus: '55% 40%' },
  gifts: { src: asset('illustrations/gifts.jpg'), focus: '78% 40%' },
  letter: { src: asset('illustrations/letter.jpg'), focus: '45% 45%' },
};
