import { asset } from './assets.js';

// The 15 shared photos. `original` is the untouched source file kept in
// /public/assets/photos/originals (byte-identical to `file`).
// Captions and dates are editable — dates marked "" are hidden.
export const photos = [
  { file: 'memory-01.jpg', original: 'IMG_20240408_222359.jpg', caption: 'A little festival of flowers', date: 'April 8, 2024' },
  { file: 'memory-02.jpg', original: 'IMG_20260520_115232.jpg', caption: 'A moment to keep', date: 'May 20, 2026' },
  { file: 'memory-03.jpg', original: 'IMG-20230408-WA0000.jpg', caption: 'That sunshine smile', date: 'April 8, 2023' },
  { file: 'memory-04.jpg', original: 'IMG-20230408-WA0001.jpg', caption: 'Little things, big joy', date: 'April 8, 2023' },
  { file: 'memory-05.jpg', original: 'IMG-20230408-WA0008.jpg', caption: 'Simply lovely', date: 'April 8, 2023' },
  { file: 'memory-06.jpg', original: 'IMG-20230414-WA0004.jpg', caption: 'A favourite frame', date: 'April 14, 2023' },
  { file: 'memory-07.jpg', original: 'IMG-20230414-WA0005.jpg', caption: 'Saved with a smile', date: 'April 14, 2023' },
  { file: 'memory-08.jpg', original: 'IMG-20230414-WA0016.jpg', caption: 'A soft little pause', date: 'April 14, 2023' },
  { file: 'memory-09.jpeg', original: 'WhatsApp Image 2026-06-29 at 4.03.53 PM (1).jpeg', caption: 'Your kind of magic', date: 'June 29, 2026' },
  { file: 'memory-10.jpeg', original: 'WhatsApp Image 2026-06-29 at 4.03.54 PM (1).jpeg', caption: 'A day to remember', date: 'June 29, 2026' },
  { file: 'memory-11.jpeg', original: 'WhatsApp Image 2026-06-29 at 4.03.54 PM.jpeg', caption: 'A little more sunshine', date: 'June 29, 2026' },
  { file: 'memory-12.jpeg', original: 'WhatsApp Image 2026-06-29 at 4.03.55 PM (1).jpeg', caption: 'Just because', date: 'June 29, 2026' },
  { file: 'memory-13.jpeg', original: 'WhatsApp Image 2026-06-29 at 4.03.55 PM.jpeg', caption: 'Memory lane', date: 'June 29, 2026' },
  { file: 'memory-14.jpeg', original: 'WhatsApp Image 2026-08-08 at 3.38.17 PM.jpeg', caption: 'Golden-hour feeling', date: 'August 8, 2026' },
  { file: 'memory-15.jpeg', original: 'WhatsApp Image 2026-11-09 at 12.50.54 PM (1).jpeg', caption: 'A keepsake moment', date: 'November 9, 2026' },
].map((photo, index) => ({
  ...photo,
  id: index,
  src: asset(`photos/${photo.file}`),
  alt: `Harshiee — ${photo.caption}`,
}));
