import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import AsciiPortrait, { useAsciiRows } from '../ui/AsciiPortrait.jsx';
import PandaBanner from '../ui/PandaBanner.jsx';
import { PORTRAIT } from '../../data/assets.js';
import { site } from '../../data/site.js';

const PORTRAIT_RATIO = 1080 / 1743;

function usePortraitWidth() {
  const measure = () => {
    const byHeight = Math.min(window.innerHeight * 0.5, 540) * PORTRAIT_RATIO;
    return Math.round(Math.min(byHeight, window.innerWidth * 0.78));
  };
  const [width, setWidth] = useState(measure);
  useEffect(() => {
    const onResize = () => setWidth(measure());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

// Phases: curtain → ascii → bloom → panda → ready
export default function OpeningScreen({ onBegin }) {
  const width = usePortraitWidth();
  const cols = width < 260 ? 62 : 76;
  const rows = useAsciiRows(PORTRAIT, cols);
  const [phase, setPhase] = useState('curtain');

  useEffect(() => {
    if (phase === 'curtain' && rows) {
      const t = setTimeout(() => setPhase('ascii'), 1400);
      return () => clearTimeout(t);
    }
    if (phase === 'bloom') {
      const t = setTimeout(() => setPhase('panda'), 1700);
      return () => clearTimeout(t);
    }
    if (phase === 'panda') {
      const t = setTimeout(() => setPhase('ready'), 2900);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [phase, rows]);

  const asciiDone = useCallback(() => setPhase((p) => (p === 'ascii' ? 'bloom' : p)), []);
  const skip = () => setPhase('ready');
  const height = Math.round(width / PORTRAIT_RATIO);
  const photoVisible = phase === 'bloom' || phase === 'panda' || phase === 'ready';

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-4">
      {/* ambient pulsing glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(246,184,196,.22), rgba(243,217,164,.06) 45%, transparent 70%)', animation: 'pulse-glow 5s ease-in-out infinite' }}
      />

      {/* loading curtain */}
      <AnimatePresence>
        {phase === 'curtain' && (
          <motion.div key="curtain" className="absolute inset-0 z-30 flex" exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
            <motion.div className="h-full w-1/2 bg-obsidian" exit={{ x: '-100%' }} transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }} />
            <motion.div className="h-full w-1/2 bg-obsidian" exit={{ x: '100%' }} transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }} />
            <motion.div
              className="absolute inset-0 grid place-items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
            >
              <div className="text-center">
                <motion.div
                  className="mx-auto mb-5 h-2 w-2 rounded-full bg-rose"
                  animate={{ scale: [1, 2.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  style={{ boxShadow: '0 0 24px 6px rgba(246,184,196,.6)' }}
                />
                <p className="kicker">{site.openingKicker}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.p
        className="kicker relative z-10 mb-4 text-center"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: phase === 'curtain' ? 0 : 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        {site.openingKicker}
      </motion.p>

      {/* Portrait stage */}
      <div className="relative z-10" style={{ width, height }}>
        {rows && phase !== 'curtain' && (
          <motion.div
            className="absolute inset-0"
            animate={
              photoVisible
                ? { opacity: 0, scale: 1.06, filter: 'blur(10px) brightness(1.8)' }
                : { opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)' }
            }
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          >
            <AsciiPortrait rows={rows} width={width} onDone={asciiDone} />
          </motion.div>
        )}
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-[22px]"
          initial={false}
          animate={
            photoVisible
              ? { opacity: 1, scale: 1, filter: 'blur(0px) brightness(1) saturate(1)' }
              : { opacity: 0, scale: 0.97, filter: 'blur(22px) brightness(2.2) saturate(0)' }
          }
          transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ boxShadow: photoVisible ? '0 40px 90px -30px rgba(0,0,0,.9), 0 0 70px -10px rgba(246,184,196,.45)' : 'none' }}
        >
          <img src={PORTRAIT} alt="Harshiee, the birthday girl, in a pink and purple langa voni" className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-white/15 ring-inset" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian/70 to-transparent" />
        </motion.div>
      </div>

      {/* Panda + banner */}
      <div className="relative z-20 -mt-8 flex h-24 w-full items-center justify-center sm:-mt-10 sm:h-32">
        {(phase === 'panda' || phase === 'ready') && (
          <PandaBanner text={site.bannerText} />
        )}
      </div>

      {/* Begin button */}
      <div className="relative z-20 mt-3 h-16">
        <AnimatePresence>
          {phase === 'ready' && (
            <motion.button
              type="button"
              onClick={onBegin}
              className="glow-button"
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.25 }}
            >
              <Sparkles size={18} />
              {site.beginLabel}
              <span className="absolute inset-0 -z-10 rounded-full bg-rose/50 blur-xl" style={{ animation: 'pulse-glow 2.6s ease-in-out infinite' }} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {phase !== 'ready' && phase !== 'curtain' && (
        <button type="button" onClick={skip} className="absolute right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 text-xs tracking-widest text-ivory/40 uppercase hover:text-ivory/80">
          Skip intro
        </button>
      )}
    </div>
  );
}
