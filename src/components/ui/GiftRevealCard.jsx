import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, X } from 'lucide-react';

/** Flip-open reveal card describing a gift. */
export default function GiftRevealCard({ gift, onClose }) {
  return createPortal(
    <AnimatePresence>
      {gift && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center bg-[#07040b]/75 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={gift.title}
          style={{ perspective: 1200 }}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ rotateY: -95, scale: 0.85, opacity: 0 }}
            animate={{ rotateY: 0, scale: 1, opacity: 1 }}
            exit={{ rotateY: 80, scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15, delay: 0.15 }}
            className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-champagne/30 p-7 text-center sm:p-9"
            style={{ background: 'linear-gradient(160deg,#2c1b3d,#160d20 70%)', boxShadow: '0 0 90px -20px rgba(243,217,164,.5), 0 40px 80px -30px rgba(0,0,0,.9)' }}
          >
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-3xl" style={{ background: `${gift.color[0]}66` }} />
            <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-ivory/70 hover:bg-white/10">
              <X size={16} />
            </button>
            <motion.div
              className="relative mx-auto grid h-20 w-20 place-items-center rounded-full text-4xl"
              style={{ background: `linear-gradient(135deg, ${gift.color[0]}, ${gift.color[1]})`, boxShadow: `0 0 40px ${gift.color[0]}99` }}
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 10, delay: 0.45 }}
            >
              <span aria-hidden="true">{gift.emoji}</span>
            </motion.div>
            <p className="kicker relative mt-5 flex items-center justify-center gap-2">
              <Gift size={12} /> {gift.tag}
            </p>
            <h2 className="relative mt-2 font-display text-4xl font-semibold">{gift.title}</h2>
            <p className="relative mt-4 leading-relaxed text-ivory/75">{gift.description}</p>
            <p className="relative mt-5 font-hand text-2xl text-rose">{gift.note}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
