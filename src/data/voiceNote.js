import { asset } from './assets.js';

// ── Personal voice note ───────────────────────────────────────────────
// Put the recording at:  public/assets/audio/birthday-wish.mp3
// (or change `file` below to match its name).
//
// Captions: `start` is the second the line begins. A line stays highlighted
// until the next line's start. `lang` is 'te' (Telugu) or 'en' (English) and
// only changes the font. ⚠ These words and timings are PLACEHOLDERS —
// replace them with exactly what is said in the recording.
export const voiceNote = {
  file: asset('audio/birthday-wish.mp3'),
  title: 'A little something in my own voice',
  subtitle: 'Voice note · for Harshiee',
  // When the file is missing, play a silent preview so the captions can still
  // be seen moving. Set to false to show only the "coming soon" message.
  previewWhenMissing: true,
  previewDuration: 38,
  captions: [
    { start: 0, lang: 'te', text: 'హాయ్ హర్షితా…' },
    { start: 2.5, lang: 'te', text: 'నీకు పుట్టినరోజు శుభాకాంక్షలు!' },
    { start: 6, lang: 'en', text: 'Happy birthday, Harshiee — my favourite person.' },
    { start: 10, lang: 'te', text: 'నీ జీవితం ఎప్పుడూ ఆనందంతో నిండాలి.' },
    { start: 14.5, lang: 'en', text: 'Take your time, breathe easy, and keep smiling.' },
    { start: 19, lang: 'te', text: 'నువ్వు నాకు చాలా విలువైనదానివి.' },
    { start: 23.5, lang: 'en', text: 'Your eyes, your smile, your silly laugh — I love all of it.' },
    { start: 29, lang: 'te', text: 'ఎప్పుడూ నీ పక్కనే ఉంటాను.' },
    { start: 33, lang: 'en', text: 'I am always here. Happy birthday, my love. ♡' },
  ],
};
