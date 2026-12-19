import { AnimatePresence, motion } from 'framer-motion';
import { illustrations } from '../../data/illustrations.js';

/**
 * A soft, painted illustration of her behind each page. Cross-fades between
 * pages and drifts slowly. On wide screens it sits to the right; on phones it
 * fills the screen more faintly so text stays readable.
 */
export default function PageIllustration({ id }) {
  const art = illustrations[id];
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <AnimatePresence initial={false}>
        {art && (
          <motion.div
            key={id}
            className="absolute inset-0 md:left-auto md:w-[min(58vw,900px)]"
            initial={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            style={{
              maskImage: 'var(--illustration-mask)',
              WebkitMaskImage: 'var(--illustration-mask)',
            }}
          >
            <motion.img
              src={art.src}
              alt=""
              className="h-full w-full object-cover opacity-[0.34] md:opacity-[0.42]"
              style={{ objectPosition: art.focus, filter: 'saturate(1.05) contrast(1.05)' }}
              animate={{ scale: [1, 1.06, 1], x: [0, -12, 0] }}
              transition={{ duration: 28, ease: 'easeInOut', repeat: Infinity }}
            />
            {/* rose glow + fade into the midnight background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_30%,rgba(246,184,196,.10),transparent_60%)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
