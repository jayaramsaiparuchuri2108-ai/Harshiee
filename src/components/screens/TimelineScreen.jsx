import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import MemoryPostcard from '../ui/MemoryPostcard.jsx';
import { timeline } from '../../data/timeline.js';

export default function TimelineScreen({ onFinished }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({ container: containerRef, target: trackRef, offset: ['start 70%', 'end 60%'] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <div ref={containerRef} className="scroll-area relative h-full w-full px-4 pt-16 pb-32 sm:pt-20">
      <motion.header className="mx-auto max-w-2xl text-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <p className="kicker">{timeline.kicker}</p>
        <h1 className="mt-2 font-display text-4xl leading-tight font-semibold sm:text-5xl">{timeline.title}</h1>
        <motion.div className="mt-5 flex justify-center text-rose/70" animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.header>

      <div ref={trackRef} className="relative mx-auto mt-8 max-w-5xl">
        {/* glowing path */}
        <div className="absolute top-0 bottom-0 left-[15px] w-[2px] bg-white/[0.07] md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          className="absolute top-0 bottom-0 left-[15px] w-[2px] origin-top md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY: draw, background: 'linear-gradient(180deg,#f3d9a4,#f6b8c4 50%,#c9627c)', boxShadow: '0 0 14px 1px rgba(246,184,196,.8)' }}
        />

        <ol className="relative m-0 list-none space-y-12 p-0 md:space-y-4">
          {timeline.moments.map((moment, i) => {
            const right = i % 2 === 1;
            return (
              <li key={moment.title} className="relative grid grid-cols-[32px_1fr] gap-4 md:grid-cols-[1fr_48px_1fr] md:gap-6">
                {/* node */}
                <motion.span
                  className="relative z-10 col-start-1 row-start-1 mt-8 grid h-8 w-8 place-items-center rounded-full border border-rose/50 bg-obsidian text-rose md:col-start-2 md:mx-auto"
                  initial={{ scale: 0.3, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ root: containerRef, amount: 0.8, once: true }}
                  transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                  style={{ boxShadow: '0 0 18px rgba(246,184,196,.55)' }}
                >
                  <Heart size={13} className="fill-rose" />
                </motion.span>
                <motion.div
                  className={`col-start-2 row-start-1 md:max-w-md ${right ? 'md:col-start-3' : 'md:col-start-1 md:justify-self-end'}`}
                  initial={{ opacity: 0, y: 50, x: 0, rotate: right ? 2 : -2, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)' }}
                  viewport={{ root: containerRef, amount: 0.25, once: true }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <MemoryPostcard moment={moment} index={i} />
                </motion.div>
              </li>
            );
          })}
        </ol>

        <motion.p
          className="relative mt-14 text-center font-hand text-3xl text-champagne"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ root: containerRef, once: true, amount: 'all' }}
          onViewportEnter={() => onFinished?.()}
        >
          …and so many chapters still to write ♡
        </motion.p>
      </div>
    </div>
  );
}
