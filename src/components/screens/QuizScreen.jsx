import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Heart, Lightbulb, Lock, LockOpen } from 'lucide-react';
import ProgressRing from '../ui/ProgressRing.jsx';
import { quiz } from '../../data/quiz.js';
import { burst, celebrate } from '../../lib/celebrate.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({ unlocked, onUnlock, onNext }) {
  const total = quiz.questions.length;
  const [step, setStep] = useState(unlocked ? total : 0);
  const [choice, setChoice] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | wrong | right
  const [wrongPicks, setWrongPicks] = useState([]);

  const done = step >= total;
  const q = quiz.questions[Math.min(step, total - 1)];
  const progress = done ? 1 : (step + (status === 'right' ? 1 : 0)) / total;

  const pick = (index, event) => {
    if (status === 'right') return;
    setChoice(index);
    const correct = q.answer === null || q.answer === index;
    if (correct) {
      setStatus('right');
      const rect = event.currentTarget.getBoundingClientRect();
      burst({ x: (rect.left + rect.width / 2) / window.innerWidth, y: rect.top / window.innerHeight, count: 28, spread: 50, scalar: 0.7 });
    } else {
      setStatus('wrong');
      setWrongPicks((w) => [...w, index]);
    }
  };

  const advance = () => {
    const nextStep = step + 1;
    setStep(nextStep);
    setChoice(null);
    setStatus('idle');
    setWrongPicks([]);
    if (nextStep >= total) {
      onUnlock();
      celebrate();
      setTimeout(() => burst({ y: 0.35, count: 140, spread: 110 }), 250);
    }
  };

  const reply = q.replies ? q.replies[choice] : q.reply;

  return (
    <div className="scroll-area flex h-full w-full justify-center px-4 pt-16 pb-28 sm:items-center-safe sm:pt-10">
      <motion.div
        className="glass relative w-full max-w-xl overflow-hidden rounded-[28px] p-6 sm:p-9"
        animate={done ? { boxShadow: '0 0 120px -10px rgba(243,217,164,.55), 0 30px 80px -20px rgba(0,0,0,.6)' } : {}}
        transition={{ duration: 1.2 }}
      >
        {/* golden unlock glow */}
        <AnimatePresence>
          {done && (
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [0, 1, 0.35], scale: [0.4, 1.4, 1.2] }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
              style={{ background: 'radial-gradient(circle at 50% 18%, rgba(243,217,164,.55), transparent 60%)' }}
            />
          )}
        </AnimatePresence>

        {/* Vault header */}
        <div className="relative flex items-center gap-4">
          <ProgressRing value={progress} size={68}>
            <motion.div
              key={done ? 'open' : 'locked'}
              initial={{ rotate: done ? -40 : 0, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14 }}
              className={done ? 'text-champagne' : 'text-rose'}
            >
              {done ? <LockOpen size={24} /> : <Lock size={22} />}
            </motion.div>
          </ProgressRing>
          <div>
            <p className="kicker">{done ? 'Access granted' : `Memory ${Math.min(step + 1, total)} of ${total}`}</p>
            <h1 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">
              {done ? quiz.unlockedTitle : quiz.title}
            </h1>
          </div>
        </div>

        <div className="relative mt-6">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -40, filter: 'blur(6px)' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {step === 0 && <p className="mb-5 text-sm leading-relaxed text-ivory/60">{quiz.subtitle}</p>}
                <h2 className="font-display text-2xl leading-snug text-ivory sm:text-[1.7rem]">{q.question}</h2>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {q.options.map((option, index) => {
                    const isChoice = choice === index;
                    const isRight = isChoice && status === 'right';
                    const isWrong = wrongPicks.includes(index);
                    return (
                      <motion.button
                        key={option}
                        type="button"
                        onClick={(event) => pick(index, event)}
                        disabled={status === 'right'}
                        initial={{ opacity: 0, y: 14 }}
                        animate={
                          isWrong && isChoice && status === 'wrong'
                            ? { opacity: 1, y: 0, x: [0, -9, 8, -5, 3, 0] }
                            : { opacity: 1, y: 0, scale: isRight ? 1.03 : 1 }
                        }
                        transition={{ delay: index * 0.06, type: 'spring', stiffness: 380, damping: 20 }}
                        whileHover={status !== 'right' ? { y: -4, scale: 1.02 } : {}}
                        whileTap={{ scale: 0.96 }}
                        className={`group relative flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                          isRight
                            ? 'border-champagne/80 bg-champagne/15 shadow-[0_0_30px_-6px_rgba(243,217,164,.7)]'
                            : isWrong
                              ? 'border-white/5 bg-white/[0.02] text-ivory/45'
                              : 'border-white/10 bg-white/[0.05] hover:border-rose/50 hover:bg-white/[0.09]'
                        }`}
                      >
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${
                            isRight ? 'bg-champagne text-[#2a1620]' : 'bg-white/10 text-rose'
                          }`}
                        >
                          {isRight ? <Check size={15} /> : LETTERS[index]}
                        </span>
                        <span className="text-[0.95rem]">{option}</span>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-5 min-h-[5.5rem]">
                  <AnimatePresence mode="wait">
                    {status === 'wrong' && (
                      <motion.div
                        key={`hint-${wrongPicks.length}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex gap-3 rounded-2xl border border-rose/20 bg-rose/[0.07] p-4 text-sm leading-relaxed text-ivory/85"
                      >
                        <Lightbulb size={18} className="mt-0.5 shrink-0 text-champagne" />
                        <span>
                          <span className="font-medium text-rose">Almost, Harshiee — </span>
                          {q.hint}
                        </span>
                      </motion.div>
                    )}
                    {status === 'right' && (
                      <motion.div
                        key="right"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <p className="flex gap-2 text-sm leading-relaxed text-champagne">
                          <Heart size={16} className="mt-0.5 shrink-0 fill-rose text-rose" />
                          {reply}
                        </p>
                        <motion.button
                          type="button"
                          onClick={advance}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.95 }}
                          className="glow-button shrink-0 self-end !px-5 !py-2.5 text-sm"
                          autoFocus
                        >
                          {step === total - 1 ? 'Unlock' : 'Next memory'} <ArrowRight size={16} />
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-center"
              >
                <p className="mx-auto max-w-sm text-ivory/75">{quiz.unlockedText}</p>
                <motion.button
                  type="button"
                  onClick={onNext}
                  className="glow-button mt-7"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Step inside <ArrowRight size={18} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
