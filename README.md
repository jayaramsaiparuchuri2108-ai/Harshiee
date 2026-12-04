# Harshiee Birthday Sanctuary

A responsive Vite + React birthday page for Harshitha, with an animated panda entrance, keepsake gifts, a heart-shaped photo gallery, a shared-memory timeline, and a gentle encouragement note.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Vercel can deploy this project with its Vite preset, build command `npm run build`, and output directory `dist`.

## Audio

The background player uses only `public/audio/Henry Moodie - pick up the phone (official video).mp3`. It autoplays and loops when the browser permits, with mute/unmute and tap-to-retry behavior. The path is URL-encoded in the app for spaces and parentheses.

The separate personal voice player uses `public/audio/birthday-wish.mp3` when present. Add that file to enable it; the app shows a friendly note when it is missing. No other audio files are discovered as background tracks.

## Panda photos and voice captions

Panda photographs and license information are in `public/images/PANDA-CREDITS.md`. The accessible hug modal uses the paired-panda photo.

The voice player expects `public/audio/birthday-wish.mp3`. In `src/App.jsx`, replace `voiceFallbackTranscript` with the actual bilingual recording transcript. For precise sync, fill `voiceCaptionSegments` with `{ start, end, text }` entries in seconds; until then, captions distribute over the audio duration.
