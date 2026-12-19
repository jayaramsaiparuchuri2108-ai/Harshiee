import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import ParticleBackdrop from './components/ui/ParticleBackdrop.jsx';
import ProgressStepper from './components/ui/ProgressStepper.jsx';
import PageIllustration from './components/ui/PageIllustration.jsx';
import OpeningScreen from './components/screens/OpeningScreen.jsx';
import QuizScreen from './components/screens/QuizScreen.jsx';
import GalleryScreen from './components/screens/GalleryScreen.jsx';
import VoiceNoteScreen from './components/screens/VoiceNoteScreen.jsx';
import TimelineScreen from './components/screens/TimelineScreen.jsx';
import GiftsScreen from './components/screens/GiftsScreen.jsx';
import LetterScreen from './components/screens/LetterScreen.jsx';
import { screens } from './data/site.js';
import { BACKGROUND_MUSIC } from './data/assets.js';

const SCREENS = [OpeningScreen, QuizScreen, GalleryScreen, VoiceNoteScreen, TimelineScreen, GiftsScreen, LetterScreen];
const QUIZ = 1;
const MUSIC_VOLUME = 0.4;

const variants = {
  enter: (dir) => ({ opacity: 0, y: dir * 36, scale: 0.97, filter: 'blur(14px)' }),
  center: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  exit: (dir) => ({ opacity: 0, y: dir * -28, scale: 1.02, filter: 'blur(10px)' }),
};

export default function App() {
  const [[index, direction], setPage] = useState([0, 1]);
  const [started, setStarted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [finished, setFinished] = useState({}); // screen id → true once fully seen
  const [musicOn, setMusicOn] = useState(true);
  const [ducked, setDucked] = useState(false);
  const musicRef = useRef(null);

  // A screen is done once she has seen all of it. Screens without a `gate`
  // (the photo gallery) never hold her back. She can only move past the
  // first screen that isn't done yet.
  const isDone = (i) => {
    const { id, gate } = screens[i];
    if (id === 'opening') return started;
    if (id === 'quiz') return unlocked;
    return !gate || Boolean(finished[id]);
  };
  let maxReachable = 0;
  while (maxReachable < SCREENS.length - 1 && isDone(maxReachable)) maxReachable += 1;

  const goTo = useCallback(
    (target) => {
      const clamped = Math.max(0, Math.min(target, maxReachable));
      setPage(([current]) => (clamped === current ? [current, 1] : [clamped, clamped > current ? 1 : -1]));
    },
    [maxReachable],
  );

  // Background music (only the shared song). Starts after "Begin the Surprise",
  // pauses while the voice note plays.
  useEffect(() => {
    const audio = new Audio(BACKGROUND_MUSIC);
    audio.loop = true;
    audio.volume = MUSIC_VOLUME;
    audio.preload = 'none';
    musicRef.current = audio;
    return () => audio.pause();
  }, []);

  useEffect(() => {
    const audio = musicRef.current;
    if (!audio || !started) return;
    if (musicOn && !ducked) audio.play().catch(() => {});
    else audio.pause();
  }, [musicOn, ducked, started]);

  const begin = useCallback(() => {
    setStarted(true);
    setPage([QUIZ, 1]);
    // Play inside the click handler so mobile browsers allow it.
    musicRef.current?.play().catch(() => {});
  }, []);

  const unlock = useCallback(() => setUnlocked(true), []);
  const markFinished = useCallback((id) => setFinished((f) => (f[id] ? f : { ...f, [id]: true })), []);

  const restart = useCallback(() => setPage(([current]) => [0, current > 0 ? -1 : 1]), []);

  // Keyboard: ← / → move between screens (the gallery lightbox captures its own keys).
  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented || document.body.dataset.lightbox === 'open') return;
      if (event.target instanceof HTMLElement && /INPUT|TEXTAREA/.test(event.target.tagName)) return;
      if (event.key === 'ArrowRight' && index < maxReachable && index > 0) goTo(index + 1);
      if (event.key === 'ArrowLeft' && index > 0) goTo(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, index, maxReachable]);

  const Screen = SCREENS[index];
  const showChrome = started && index > 0;
  const nextBlocked = index >= maxReachable;
  const gateHint = nextBlocked && index < SCREENS.length - 1 ? screens[index].gate : null;

  return (
    <MotionConfig reducedMotion="user">
      <PageIllustration id={screens[index].id} />
      <ParticleBackdrop />
      <div className="vignette" />
      <div className="film-grain" aria-hidden="true" />

      <main className="relative z-10 h-dvh w-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.section
            key={screens[index].id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
            aria-label={screens[index].label}
          >
            <Screen
              onBegin={begin}
              onUnlock={unlock}
              unlocked={unlocked}
              onNext={() => goTo(index + 1)}
              onJump={goTo}
              onRestart={restart}
              onDuckMusic={setDucked}
              finished={Boolean(finished[screens[index].id])}
              onFinished={() => markFinished(screens[index].id)}
            />
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Audio toggle */}
      <AnimatePresence>
        {started && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => setMusicOn((on) => !on)}
            aria-label={musicOn ? 'Mute background music' : 'Play background music'}
            aria-pressed={musicOn}
            className="glass fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-50 grid h-11 w-11 place-items-center rounded-full text-rose"
          >
            {musicOn && !ducked ? <Volume2 size={18} /> : <VolumeX size={18} />}
            {musicOn && !ducked && (
              <span className="absolute inset-0 rounded-full border border-rose/40" style={{ animation: 'pulse-glow 2.4s ease-in-out infinite' }} />
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom navigation */}
      <AnimatePresence>
        {showChrome && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="pointer-events-none fixed inset-x-0 bottom-[max(0.9rem,env(safe-area-inset-bottom))] z-40 flex items-center justify-center gap-2 px-3"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => goTo(index - 1)}
              className="glass pointer-events-auto grid h-10 w-10 place-items-center rounded-full text-ivory/80 hover:text-white"
              aria-label="Previous screen"
            >
              <ChevronLeft size={18} />
            </motion.button>
            <ProgressStepper screens={screens} current={index} maxReachable={maxReachable} onJump={goTo} />
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => goTo(index + 1)}
              disabled={nextBlocked}
              className="glass pointer-events-auto grid h-10 w-10 place-items-center rounded-full text-ivory/80 hover:text-white disabled:opacity-30"
              aria-label={gateHint ? `Next (locked: ${gateHint})` : 'Next screen'}
            >
              <ChevronRight size={18} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* What still needs to be seen before Next unlocks */}
      <AnimatePresence>
        {showChrome && gateHint && (
          <motion.p
            key={gateHint}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ delay: 0.8 }}
            role="status"
            className="glass pointer-events-none fixed bottom-[calc(max(0.9rem,env(safe-area-inset-bottom))+3.1rem)] left-1/2 z-40 -translate-x-1/2 rounded-full px-4 py-1.5 text-center text-[0.72rem] whitespace-nowrap text-champagne/90"
          >
            {gateHint}
          </motion.p>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
