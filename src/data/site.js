// Global text used across the experience.
export const site = {
  name: 'Harshiee',
  fullName: 'Harshitha',
  birthday: 'December 22, 2026',
  bannerText: 'Happy Birthday Harshiee',
  openingKicker: 'December 22 · a little midnight surprise',
  beginLabel: 'Begin the Surprise',
  closingBadge: 'December 22, 2026 • Made with love for Harshiee',
};

// Labels for the floating progress indicator (one per screen, in order).
// `gate` is shown above the Next button until that screen is finished.
// Screens without a gate (the photo gallery) can be left at any time.
export const screens = [
  { id: 'opening', label: 'Opening' },
  { id: 'quiz', label: 'The Gate', gate: 'Answer every memory to unlock the next page ♡' },
  { id: 'gallery', label: 'Photo Heart' },
  { id: 'voice', label: 'Voice Note', gate: 'Listen to the whole voice note to continue ♡' },
  { id: 'timeline', label: 'Our Story', gate: 'Scroll through every chapter to continue ♡' },
  { id: 'gifts', label: 'Gifts', gate: 'Unwrap every gift to continue ♡' },
  { id: 'letter', label: 'Letter' },
];
