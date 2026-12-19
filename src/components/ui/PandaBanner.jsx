import { motion } from 'framer-motion';
import { PANDA_PHOTO } from '../../data/assets.js';

/**
 * A real panda photo in a glossy 3D medallion that "walks" in from the left,
 * tugging a celebration banner on a rope behind it.
 */
export default function PandaBanner({ text, onArrived }) {
  return (
    <motion.div
      className="relative flex items-center justify-center"
      initial={{ x: '-115vw' }}
      animate={{ x: 0 }}
      transition={{ duration: 2.6, ease: [0.3, 0.75, 0.3, 1] }}
      onAnimationComplete={onArrived}
    >
      {/* Banner (lags slightly behind, swaying as it is dragged) */}
      <motion.div
        className="relative z-0 origin-right"
        initial={{ rotate: -7, x: -30 }}
        animate={{ rotate: [-7, 3, -1.5, 0.6, 0], x: 0 }}
        transition={{ duration: 3.2, ease: 'easeOut' }}
      >
        <div
          className="relative rounded-md px-5 py-2.5 sm:px-8 sm:py-3.5"
          style={{
            background: 'linear-gradient(180deg,#f9c9d2 0%,#f6b8c4 45%,#e396a6 100%)',
            boxShadow: '0 18px 40px -12px rgba(201,98,124,.7), inset 0 1px 0 rgba(255,255,255,.7), inset 0 -3px 0 rgba(120,40,70,.25)',
            clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%,5% 50%)',
          }}
        >
          <span className="block whitespace-nowrap font-display text-[1.35rem] font-bold italic text-[#3a1426] sm:text-4xl">
            {text}
          </span>
          {/* little bunting flags */}
          <div className="pointer-events-none absolute -top-2 left-[7%] right-2 flex justify-between">
            {Array.from({ length: 9 }, (_, i) => (
              <span
                key={i}
                className="block h-3 w-3 rotate-45"
                style={{ background: i % 2 ? '#f3d9a4' : '#fff', boxShadow: '0 2px 6px rgba(0,0,0,.25)' }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Rope */}
      <svg width="34" height="20" viewBox="0 0 34 20" className="-mx-1 z-0" aria-hidden="true">
        <motion.path
          d="M0 10 Q17 20 34 8"
          fill="none"
          stroke="#f3d9a4"
          strokeWidth="2.2"
          strokeLinecap="round"
          animate={{ d: ['M0 10 Q17 20 34 8', 'M0 10 Q17 4 34 8', 'M0 10 Q17 14 34 8'] }}
          transition={{ duration: 0.6, repeat: 4, repeatType: 'mirror' }}
        />
      </svg>

      {/* Panda medallion with a waddling walk cycle */}
      <motion.div
        className="relative z-10 shrink-0"
        animate={{ y: [0, -7, 0, -7, 0, -7, 0, -4, 0], rotate: [0, -5, 0, 5, 0, -5, 0, 3, 0] }}
        transition={{ duration: 2.6, ease: 'easeInOut' }}
      >
        <div
          className="relative h-20 w-20 overflow-hidden rounded-full sm:h-28 sm:w-28"
          style={{
            boxShadow:
              '0 22px 40px -10px rgba(0,0,0,.75), 0 0 0 3px rgba(243,217,164,.85), 0 0 0 7px rgba(246,184,196,.25), 0 0 40px rgba(246,184,196,.45)',
          }}
        >
          <img src={PANDA_PHOTO} alt="A giant panda happily pulling the birthday banner" className="h-full w-full scale-[1.35] object-cover object-[48%_40%]" />
          {/* glossy 3D highlight */}
          <span
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle at 30% 22%,rgba(255,255,255,.55),transparent 38%), radial-gradient(circle at 70% 90%,rgba(0,0,0,.35),transparent 55%)' }}
          />
        </div>
        <motion.span
          className="absolute -top-2 -right-1 text-lg"
          animate={{ y: [0, -4, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          aria-hidden="true"
        >
          🎉
        </motion.span>
        <span className="absolute -bottom-3 left-1/2 h-3 w-16 -translate-x-1/2 rounded-full bg-black/50 blur-md" />
      </motion.div>
    </motion.div>
  );
}
