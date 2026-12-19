import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Images, Mic, RotateCcw } from 'lucide-react';
import FoldedLetter from '../ui/FoldedLetter.jsx';
import { letter } from '../../data/letter.js';
import { site } from '../../data/site.js';

const WORD_GAP = 0.045; // seconds between words — the "typewriter rhythm"
const PARAGRAPH_PAUSE = 0.6;

export default function LetterScreen({ onRestart, onJump }) {
  const [unfolded, setUnfolded] = useState(false);

  // Work out when each word starts so paragraphs flow one after another.
  const { blocks, correction, total } = useMemo(() => {
    let t = 0.2;
    const fix = letter.correction;
    const all = [letter.greeting, ...letter.paragraphs, letter.signOff, letter.signature];
    let corr = null;
    const out = all.map((text, index) => {
      const words = text.split(' ').map((word, i) => ({ word, delay: t + i * WORD_GAP }));
      t += words.length * WORD_GAP;
      // Sign-off: write the struck phrase, then circle → strike → handwrite the replacement.
      if (fix && index === all.length - 2) {
        const appear = t + 0.1;
        corr = { ...fix, appear, circle: appear + 0.9, strike: appear + 1.9, write: appear + 2.5 };
        t = corr.write + 1.4;
      }
      t += PARAGRAPH_PAUSE;
      return words;
    });
    return { blocks: out, correction: corr, total: t };
  }, []);

  const renderBlock = (words, className, key, extra = null) => (
    <p key={key} className={className}>
      {words.map(({ word, delay }, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
          animate={unfolded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ delay, duration: 0.5 }}
        >
          {word}{' '}
        </motion.span>
      ))}
      {extra}
    </p>
  );

  // "my love." gets circled, crossed out, and "Harshiee." is written above it.
  const ink = { stroke: '#e8869b', strokeWidth: 2.2, fill: 'none', strokeLinecap: 'round', vectorEffect: 'non-scaling-stroke' };
  const draw = (delay, duration) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: unfolded ? { pathLength: 1, opacity: 1 } : {},
    transition: { pathLength: { delay, duration, ease: 'easeInOut' }, opacity: { delay, duration: 0.01 } },
  });
  const correctionMark = correction && (
    <span className="relative inline-block whitespace-pre">
      <motion.span
        className="inline-block"
        initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
        animate={unfolded ? { opacity: [0, 1, 1, 0.55], y: 0, filter: 'blur(0px)' } : {}}
        transition={{ delay: correction.appear, duration: correction.write - correction.appear, times: [0, 0.2, 0.75, 1] }}
      >
        {correction.struck}
      </motion.span>
      <svg className="pointer-events-none absolute -inset-x-[14%] -inset-y-[30%] h-[160%] w-[128%] overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M70 6 C40 1 6 6 4 20 C2 34 40 39 70 36 C92 33 99 22 95 13 C91 5 74 3 56 5" style={ink} {...draw(correction.circle, 0.9)} />
        <motion.path d="M6 24 C30 20 62 19 96 14" style={ink} {...draw(correction.strike, 0.45)} />
      </svg>
      <motion.span
        className="absolute right-0 bottom-[112%] origin-bottom-right -rotate-6 font-hand text-[1.9rem] whitespace-nowrap not-italic text-rose sm:text-[2.2rem]"
        initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
        animate={unfolded ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 } : {}}
        transition={{ delay: correction.write, duration: 1.1, ease: 'easeOut', opacity: { delay: correction.write, duration: 0.01 } }}
        style={{ textShadow: '0 0 14px rgba(246,184,196,.45)' }}
      >
        {correction.replacement}
      </motion.span>
      <span className="sr-only"> (crossed out, replaced with {correction.replacement})</span>
    </span>
  );

  const last = blocks.length - 1;

  return (
    <div className="scroll-area flex h-full w-full flex-col items-center px-4 pt-20 pb-32 sm:pt-24">
      <FoldedLetter onUnfolded={() => setUnfolded(true)}>
        {renderBlock(blocks[0], 'font-hand text-3xl text-rose sm:text-4xl', 'greeting')}
        <div className="mt-4 space-y-4 font-display text-[1.15rem] leading-relaxed text-ivory/85 sm:text-[1.3rem]">
          {blocks.slice(1, last - 1).map((words, i) => renderBlock(words, '', `p${i}`))}
        </div>
        <div className={`text-right ${correction ? 'mt-16' : 'mt-7'}`}>
          {renderBlock(blocks[last - 1], 'font-display text-xl italic text-champagne sm:text-2xl', 'signoff', correctionMark)}
          {renderBlock(blocks[last], 'mt-1 font-hand text-3xl text-rose', 'sig')}
        </div>
      </FoldedLetter>

      <AnimatePresence>
        {unfolded && (
          <motion.div
            className="mt-10 flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(total * 0.85, 9), duration: 0.9 }}
          >
            <div
              className="relative rounded-full border border-champagne/40 px-6 py-2.5 text-center text-xs tracking-[0.18em] text-champagne uppercase sm:text-sm"
              style={{ boxShadow: '0 0 40px -6px rgba(243,217,164,.55), inset 0 0 20px rgba(243,217,164,.08)' }}
            >
              {site.closingBadge}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className="quiet-button" onClick={onRestart}>
                <RotateCcw size={15} /> Replay From Start
              </button>
              <button type="button" className="quiet-button" onClick={() => onJump(2)}>
                <Images size={15} /> Gallery
              </button>
              <button type="button" className="quiet-button" onClick={() => onJump(3)}>
                <Mic size={15} /> Voice Note
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
