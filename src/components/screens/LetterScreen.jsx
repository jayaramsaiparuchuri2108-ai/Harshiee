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
  const { blocks, total } = useMemo(() => {
    let t = 0.2;
    const all = [letter.greeting, ...letter.paragraphs, letter.signOff, letter.signature];
    const out = all.map((text) => {
      const words = text.split(' ').map((word, i) => ({ word, delay: t + i * WORD_GAP }));
      t += words.length * WORD_GAP + PARAGRAPH_PAUSE;
      return words;
    });
    return { blocks: out, total: t };
  }, []);

  const renderBlock = (words, className, key) => (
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
    </p>
  );

  const last = blocks.length - 1;

  return (
    <div className="scroll-area flex h-full w-full flex-col items-center px-4 pt-20 pb-32 sm:pt-24">
      <FoldedLetter onUnfolded={() => setUnfolded(true)}>
        {renderBlock(blocks[0], 'font-hand text-3xl text-rose sm:text-4xl', 'greeting')}
        <div className="mt-4 space-y-4 font-display text-[1.15rem] leading-relaxed text-ivory/85 sm:text-[1.3rem]">
          {blocks.slice(1, last - 1).map((words, i) => renderBlock(words, '', `p${i}`))}
        </div>
        <div className="mt-7 text-right">
          {renderBlock(blocks[last - 1], 'font-display text-xl italic text-champagne sm:text-2xl', 'signoff')}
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
