import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import GiftBox3D from '../ui/GiftBox3D.jsx';
import GiftRevealCard from '../ui/GiftRevealCard.jsx';
import { giftRoom, gifts } from '../../data/gifts.js';
import { celebrate, elementOrigin, sparkle } from '../../lib/celebrate.js';
import { PANDA_HUG_PHOTO } from '../../data/assets.js';

function useBoxSize() {
  const get = () => (window.innerWidth < 640 ? 92 : 118);
  const [size, setSize] = useState(get);
  useEffect(() => {
    const onResize = () => setSize(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}

export default function GiftsScreen({ onFinished }) {
  const [opened, setOpened] = useState([]);
  const [popping, setPopping] = useState(null);
  const [showing, setShowing] = useState(null);
  const refs = useRef({});
  const size = useBoxSize();
  const allOpen = opened.length === gifts.length;

  const open = (gift) => {
    if (opened.includes(gift.id)) {
      setShowing(gift);
      return;
    }
    const origin = elementOrigin(refs.current[gift.id]);
    setPopping(gift.id);
    setOpened((o) => [...o, gift.id]);
    setTimeout(() => sparkle({ x: origin.x, y: origin.y - 0.05 }), 180);
    setTimeout(() => setShowing(gift), 900);
    setTimeout(() => setPopping(null), 1500);
  };

  const close = () => {
    setShowing(null);
    if (opened.length === gifts.length) onFinished?.();
    if (opened.length === gifts.length && !celebratedRef.current) {
      celebratedRef.current = true;
      setTimeout(celebrate, 300);
    }
  };
  const celebratedRef = useRef(false);

  return (
    <div className="scroll-area flex h-full w-full flex-col items-center px-4 pt-16 pb-28 sm:justify-center-safe sm:pt-8">
      <motion.div className="text-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <p className="kicker">{giftRoom.kicker}</p>
        <h1 className="mx-auto mt-2 max-w-xl font-display text-4xl leading-tight font-semibold sm:text-5xl">{giftRoom.title}</h1>
      </motion.div>

      {/* tracker */}
      <motion.div className="glass mt-5 flex items-center gap-3 rounded-full px-4 py-2 text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} aria-live="polite">
        <div className="flex gap-1.5">
          {gifts.map((g) => (
            <motion.span key={g.id} className="block h-2 w-2 rounded-full" animate={{ backgroundColor: opened.includes(g.id) ? '#f3d9a4' : 'rgba(255,255,255,.2)', scale: opened.includes(g.id) ? [1, 1.8, 1] : 1 }} />
          ))}
        </div>
        <span className="font-mono text-ivory/80">
          {opened.length} / {gifts.length} unwrapped
        </span>
      </motion.div>

      {/* showcase */}
      <div className="relative mt-6 w-full max-w-4xl">
        <div className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto h-24 max-w-3xl rounded-[50%] bg-champagne/10 blur-3xl" />
        <div className={`relative grid justify-items-center gap-x-2 gap-y-6 ${gifts.length > 2 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 sm:gap-x-12'}`}>
          {gifts.map((gift, i) => {
            const isOpen = opened.includes(gift.id);
            return (
              <motion.button
                key={gift.id}
                type="button"
                ref={(el) => (refs.current[gift.id] = el)}
                onClick={() => open(gift)}
                className="group flex flex-col items-center"
                initial={{ opacity: 0, y: 40, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.35 + i * 0.12, type: 'spring', stiffness: 140, damping: 14 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.94 }}
                aria-label={isOpen ? `Reopen ${gift.title}` : `Unwrap gift ${i + 1}`}
              >
                <div style={{ animation: isOpen ? 'none' : `breathe ${3.2 + i * 0.4}s ease-in-out ${i * 0.3}s infinite` }}>
                  <GiftBox3D size={size} colors={gift.color} ribbon={gift.ribbon} opened={isOpen} popping={popping === gift.id} />
                </div>
                <span className="-mt-2 font-display text-lg font-semibold sm:text-xl">{isOpen ? gift.title : `Gift no. ${i + 1}`}</span>
                <span className="mt-0.5 text-xs text-ivory/50 transition-colors group-hover:text-rose">{isOpen ? 'Tap to read again' : 'Tap to unwrap'}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {allOpen && !showing && (
          <motion.div
            initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            className="glass mt-8 flex max-w-md items-center gap-4 rounded-3xl p-3 pr-5"
          >
            <motion.img
              src={PANDA_HUG_PHOTO}
              alt="Two pandas sharing a big warm hug"
              className="h-16 w-20 shrink-0 rounded-2xl object-cover ring-1 ring-champagne/40"
              initial={{ rotate: -8, scale: 0.6 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.2 }}
            />
            <p className="flex gap-2 text-sm leading-relaxed text-champagne">
              <Sparkles size={16} className="mt-0.5 shrink-0" /> {giftRoom.allOpenedText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <GiftRevealCard gift={showing} onClose={close} />
    </div>
  );
}
