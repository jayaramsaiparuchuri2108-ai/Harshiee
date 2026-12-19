import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import VoicePlayerMockup, { formatTime, useVoicePlayer } from '../ui/VoicePlayerMockup.jsx';
import { voiceNote } from '../../data/voiceNote.js';
import { asset } from '../../data/assets.js';

const COVER = asset('photos/memory-11.jpeg');

export default function VoiceNoteScreen({ onDuckMusic, finished, onFinished }) {
  const player = useVoicePlayer({
    src: voiceNote.file,
    previewWhenMissing: voiceNote.previewWhenMissing,
    previewDuration: voiceNote.previewDuration,
    onPlayingChange: onDuckMusic,
  });
  const { captions } = voiceNote;

  // Until she has listened to the end, she can rewind but not skip ahead of
  // the furthest point she has heard.
  const [heard, setHeard] = useState(0);
  useEffect(() => {
    if (player.time > heard && player.time - heard < 2) setHeard(player.time);
  }, [player.time, heard]);
  useEffect(() => {
    if (player.duration > 0 && player.time >= player.duration - 0.6) onFinished?.();
  }, [player.time, player.duration, onFinished]);
  const seek = (t) => player.seek(finished ? t : Math.min(t, heard));
  const playerWithLimit = { ...player, seek };
  const listRef = useRef(null);
  const lineRefs = useRef([]);

  let active = -1;
  captions.forEach((line, i) => {
    if (player.time >= line.start && (player.time > 0 || player.playing)) active = i;
  });

  useEffect(() => {
    const list = listRef.current;
    const el = lineRefs.current[active];
    if (!list || !el) return;
    list.scrollTo({ top: el.offsetTop - list.clientHeight / 2 + el.clientHeight / 2, behavior: 'smooth' });
  }, [active]);

  const missingNote =
    voiceNote.previewWhenMissing ? 'Preview mode — captions only until the voice note is added.' : 'The voice note is on its way ♡';

  return (
    <div className="scroll-area flex h-full w-full flex-col items-center px-4 pt-16 pb-28 lg:justify-center-safe lg:pt-8">
      <motion.div className="mb-6 text-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <p className="kicker">Press play · put your earphones in</p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
          In my own <em className="text-gradient">voice</em>
        </h1>
      </motion.div>

      <div className="flex w-full max-w-5xl flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-center lg:gap-10">
        <motion.div initial={{ opacity: 0, y: 30, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.3, type: 'spring', stiffness: 120, damping: 16 }} className="flex w-full justify-center lg:w-auto">
          <VoicePlayerMockup player={playerWithLimit} title={voiceNote.title} subtitle={voiceNote.subtitle} cover={COVER} previewNote={missingNote} />
        </motion.div>

        {/* Lyric-style synced captions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, type: 'spring', stiffness: 120, damping: 16 }}
          className="glass relative w-full max-w-sm overflow-hidden rounded-[28px] lg:max-w-md"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <p className="kicker">Captions · English & తెలుగు</p>
            <span className="font-mono text-[0.7rem] text-ivory/45">{formatTime(player.time)}</span>
          </div>
          <div
            ref={listRef}
            className="scroll-area relative h-[17rem] px-5 py-[6.5rem] lg:h-[27rem]"
            style={{ maskImage: 'linear-gradient(transparent, #000 28%, #000 72%, transparent)', WebkitMaskImage: 'linear-gradient(transparent, #000 28%, #000 72%, transparent)' }}
          >
            {captions.map((line, i) => {
              const isActive = i === active;
              const isPast = i < active;
              return (
                <motion.button
                  type="button"
                  key={`${line.start}-${i}`}
                  ref={(el) => (lineRefs.current[i] = el)}
                  onClick={() => seek(line.start)}
                  animate={{ opacity: isActive ? 1 : isPast ? 0.45 : 0.3, scale: isActive ? 1.04 : 1, x: isActive ? 6 : 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                  className={`block w-full origin-left py-2 text-left leading-snug ${line.lang === 'te' ? 'telugu text-lg sm:text-xl' : 'font-display text-xl sm:text-2xl'}`}
                  style={{
                    color: isActive ? '#fff3e2' : '#fbf3ea',
                    textShadow: isActive ? '0 0 18px rgba(246,184,196,.75)' : 'none',
                  }}
                >
                  {line.text}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
