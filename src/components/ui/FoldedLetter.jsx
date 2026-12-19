import { motion } from 'framer-motion';

const paper = {
  background: 'linear-gradient(180deg,#2a1d33,#22172b)',
  backgroundImage:
    'linear-gradient(180deg,rgba(255,255,255,.03),rgba(0,0,0,.08)), repeating-linear-gradient(180deg, transparent 0 31px, rgba(243,217,164,.07) 31px 32px)',
};

/**
 * Midnight stationery that unfolds from a tri-fold: the top and bottom thirds
 * swing open in 3D, then `children` (the letter text) are revealed.
 */
export default function FoldedLetter({ children, onUnfolded }) {
  return (
    <div className="relative w-full max-w-2xl" style={{ perspective: 1600 }}>
      <motion.div
        className="relative rounded-[6px] border border-champagne/15 px-6 py-9 shadow-[0_50px_100px_-30px_rgba(0,0,0,.95),0_0_80px_-30px_rgba(246,184,196,.35)] sm:px-12 sm:py-12"
        style={paper}
        initial={{ scaleY: 0.34, opacity: 0, y: 40 }}
        animate={{ scaleY: 1, opacity: 1, y: 0 }}
        transition={{ scaleY: { delay: 0.9, duration: 1.1, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.6 }, y: { duration: 0.8 } }}
        onAnimationComplete={onUnfolded}
      >
        {/* fold creases */}
        <span className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-black/30 shadow-[0_1px_0_rgba(255,255,255,.05)]" />
        <span className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-black/30 shadow-[0_1px_0_rgba(255,255,255,.05)]" />
        {/* wax seal */}
        <motion.span
          className="absolute -top-6 left-1/2 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full font-display text-xl text-[#fbe3e8]"
          style={{ background: 'radial-gradient(circle at 35% 30%,#e88a9e,#a33f5a 70%)', boxShadow: '0 6px 16px rgba(0,0,0,.5), inset 0 -3px 6px rgba(0,0,0,.3)' }}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 12 }}
        >
          H
        </motion.span>
        {children}
      </motion.div>

      {/* top and bottom flaps swinging open */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/3 origin-bottom rounded-t-[6px] border border-champagne/15"
        style={{ ...paper, backfaceVisibility: 'hidden' }}
        initial={{ rotateX: 0, opacity: 1 }}
        animate={{ rotateX: 178, opacity: 0 }}
        transition={{ delay: 0.5, duration: 1.2, ease: [0.65, 0, 0.35, 1], opacity: { delay: 1.4, duration: 0.3 } }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 origin-top rounded-b-[6px] border border-champagne/15"
        style={{ ...paper, backfaceVisibility: 'hidden' }}
        initial={{ rotateX: 0, opacity: 1 }}
        animate={{ rotateX: -178, opacity: 0 }}
        transition={{ delay: 0.75, duration: 1.2, ease: [0.65, 0, 0.35, 1], opacity: { delay: 1.65, duration: 0.3 } }}
      />
    </div>
  );
}
