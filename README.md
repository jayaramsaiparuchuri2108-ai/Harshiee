# Harshiee — Birthday Surprise (December 22, 2026)

A cinematic, screen-by-screen birthday experience built with React, Vite, Tailwind CSS v4, Framer Motion, lucide-react and canvas-confetti.

## Run

```sh
npm install
npm run dev            # local development
npm run build          # production build → dist/
npm run check:assets   # verifies every referenced asset exists
```

Vercel: import the repo, preset **Vite**, build `npm run build`, output `dist` (also set in `vercel.json`).

## Screens

| # | Screen | Component |
|---|--------|-----------|
| 1 | Opening: ASCII portrait → photo bloom → panda banner | `src/components/screens/OpeningScreen.jsx` |
| 2 | Memory quiz vault (unlocks the rest) | `QuizScreen.jsx` |
| 3 | 15-photo heart gallery + Polaroid lightbox | `GalleryScreen.jsx` |
| 4 | Voice-note player with English + Telugu synced captions | `VoiceNoteScreen.jsx` |
| 5 | Six-moment memory timeline | `TimelineScreen.jsx` |
| 6 | 3D gift unboxing room | `GiftsScreen.jsx` |
| 7 | Folded closing letter | `LetterScreen.jsx` |

## Editing the words

Everything she reads is in `src/data/`:

- `site.js`: name, banner text, closing badge, progress labels
- `quiz.js`: questions, options, correct answers, hints
- `photos.js`: gallery captions and dates
- `voiceNote.js`: voice-note file path, captions and timestamps
- `timeline.js`: the six moments and their photos
- `gifts.js`: gift titles and descriptions (two more are commented out, ready to re-enable)
- `letter.js`: the closing letter

## Adding the voice note

Save the recording as `public/assets/audio/birthday-wish.mp3`, then set the real words and start times (in seconds) in `src/data/voiceNote.js`. Until the file exists, the player runs a silent caption preview. Set `previewWhenMissing: false` to turn the preview off.

## Assets

```
public/assets/
├── photos/            memory-01 … memory-15 (used by the app)
│   └── originals/     every photo under its original filename, unchanged (the 15 gallery photos + 10 added later)
├── audio/             Henry Moodie - pick up the phone (official video).mp3 (background music)
├── media/             panda-realistic.jpg, panda-hug.jpg, PANDA-CREDITS.md
└── illustrations/     painted page backgrounds, one per page
```

The panda photos come from Wikimedia Commons (CC BY 2.0 / CC BY-SA 4.0). See `public/assets/media/PANDA-CREDITS.md`.

## Page background illustrations

Every page has a soft painted illustration of her behind it (`src/components/ui/PageIllustration.jsx`). The pictures live in `public/assets/illustrations/` and are chosen per page in `src/data/illustrations.js`. They were made from photos in `public/assets/photos/originals/` with:

```sh
pip install opencv-python-headless
python3 scripts/make-illustrations.py
```

To use a different photo for a page, change its filename in the `PAGES` list in that script and run it again.
