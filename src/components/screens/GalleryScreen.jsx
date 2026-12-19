import { useState } from 'react';
import { motion } from 'framer-motion';
import TiltPhoto from '../ui/TiltPhoto.jsx';
import Lightbox from '../ui/Lightbox.jsx';
import { photos } from '../../data/photos.js';

// Heart layout in "heart units" (x: -16…16, y: 11.5 top … -16 bottom), mirrored left/right.
const HALF = [
  [4.5, 10.5],
  [11, 11.5],
  [15.5, 5],
  [13.5, -3],
  [7.5, -10],
  [6.5, 2.5],
];
const CENTER = [
  [0, 4],
  [0, -4.5],
  [0, -16],
];
const POINTS = [...HALF.map(([x, y]) => [-x, y]), ...CENTER, ...HALF.map(([x, y]) => [x, y])];
const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 14, 13, 12, 11, 10, 9]; // photo order around the heart
const TILE = 8;
const W = 32 + TILE;
const H = 27.5 + TILE;

export default function GalleryScreen() {
  const [open, setOpen] = useState(null);

  return (
    <div className="scroll-area flex h-full w-full flex-col items-center px-3 pt-16 pb-28 sm:justify-center-safe sm:pt-8">
      <motion.div className="mb-4 text-center sm:mb-6" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <p className="kicker">Fifteen little moments</p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
          A heart full of <em className="text-gradient">you</em>
        </h1>
        <p className="mt-2 text-sm text-ivory/55">Tap any photo to open it.</p>
      </motion.div>

      <div className="relative w-full max-w-[min(94vw,640px)] sm:max-w-[min(60vh*1.13,640px)]" style={{ aspectRatio: `${W} / ${H}` }}>
        <div
          className="pointer-events-none absolute inset-[10%] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,98,124,.35), transparent 65%)', filter: 'blur(30px)', animation: 'pulse-glow 4s ease-in-out infinite' }}
        />
        {ORDER.map((pointIndex, i) => {
          const [x, y] = POINTS[pointIndex];
          const photo = photos[i];
          return (
            <TiltPhoto
              key={photo.id}
              src={photo.src}
              alt={photo.caption}
              onClick={() => setOpen(i)}
              rotate={((i * 37) % 11) - 5}
              delay={0.15 + i * 0.05}
              style={{
                left: `${((x + 16) / W) * 100}%`,
                top: `${((11.5 - y) / H) * 100}%`,
                width: `${(TILE / W) * 100 * 1.04}%`,
                height: `${(TILE / H) * 100 * 1.04}%`,
              }}
            />
          );
        })}
      </div>

      <Lightbox photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </div>
  );
}
