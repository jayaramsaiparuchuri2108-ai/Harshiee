import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import PolaroidFrame from './PolaroidFrame.jsx';

/** Full-screen Polaroid lightbox with arrows, keyboard, swipe and a filmstrip. */
export default function Lightbox({ photos, index, onChange, onClose }) {
  const open = index !== null;
  const photo = open ? photos[index] : null;
  const go = (delta) => onChange((index + delta + photos.length) % photos.length);

  useEffect(() => {
    if (!open) return undefined;
    document.body.dataset.lightbox = 'open';
    const onKey = (event) => {
      if (event.key === 'ArrowRight') go(1);
      else if (event.key === 'ArrowLeft') go(-1);
      else if (event.key === 'Escape') onClose();
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      delete document.body.dataset.lightbox;
      window.removeEventListener('keydown', onKey);
    };
  });

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#07040b]/90 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={onClose}
        >
          <button type="button" onClick={onClose} aria-label="Close photo" className="glass absolute top-[max(1rem,env(safe-area-inset-top))] right-4 z-10 grid h-11 w-11 place-items-center rounded-full">
            <X size={18} />
          </button>
          <p className="kicker absolute top-[max(1.4rem,env(safe-area-inset-top))] left-5">
            {index + 1} / {photos.length}
          </p>

          <div className="relative flex w-full flex-1 items-center justify-center px-4 pt-16 pb-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="glass absolute left-3 z-10 hidden h-12 w-12 place-items-center rounded-full sm:grid lg:left-10">
              <ChevronLeft />
            </button>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={photo.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70 || info.velocity.x < -400) go(1);
                  else if (info.offset.x > 70 || info.velocity.x > 400) go(-1);
                }}
                initial={{ opacity: 0, scale: 0.9, rotate: 4, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, rotate: -1.5, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.92, rotate: -6, filter: 'blur(8px)' }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <PolaroidFrame
                  src={photo.src}
                  alt={photo.alt}
                  caption={photo.caption}
                  date={photo.date}
                  imgClassName="max-h-[calc(100dvh-17rem)] w-auto max-w-[min(82vw,720px)] object-contain"
                />
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="glass absolute right-3 z-10 hidden h-12 w-12 place-items-center rounded-full sm:grid lg:right-10">
              <ChevronRight />
            </button>
          </div>

          {/* Filmstrip */}
          <div className="w-full max-w-3xl px-3 pb-[max(1rem,env(safe-area-inset-bottom))]" onClick={(e) => e.stopPropagation()}>
            <div className="scroll-area flex gap-2 overflow-x-auto rounded-2xl bg-black/30 p-2 [scrollbar-width:none]">
              {photos.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onChange(i)}
                  aria-label={`Show photo ${i + 1}`}
                  className={`relative h-14 w-11 shrink-0 overflow-hidden rounded-md transition-all duration-300 ${i === index ? 'opacity-100 ring-2 ring-champagne' : 'opacity-40 hover:opacity-80'}`}
                  ref={(el) => i === index && el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })}
                >
                  <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <p className="mt-2 text-center text-[0.7rem] tracking-wider text-ivory/35 sm:hidden">Swipe to browse</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
