import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mic, Pause, Play } from 'lucide-react';

const BARS = 32;
export const formatTime = (s) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

/**
 * Audio engine for the voice note. Falls back to a silent, timed preview when
 * the recording file can't be loaded (and `previewWhenMissing` is on).
 */
export function useVoicePlayer({ src, previewWhenMissing, previewDuration, onPlayingChange }) {
  const audioRef = useRef(null);
  const analyserRef = useRef(null);
  const ctxRef = useRef(null);
  const previewRef = useRef({ start: 0, offset: 0 });
  const [state, setState] = useState({ playing: false, time: 0, duration: 0, status: 'loading' });
  const status = state.status; // loading | ready | missing

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.src = src;
    audioRef.current = audio;
    const onMeta = () => setState((s) => ({ ...s, duration: audio.duration, status: 'ready' }));
    const onTime = () => setState((s) => ({ ...s, time: audio.currentTime }));
    const onEnd = () => setState((s) => ({ ...s, playing: false, time: s.duration }));
    const onError = () => setState((s) => ({ ...s, status: 'missing', duration: previewDuration }));
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnd);
    audio.addEventListener('error', onError);
    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnd);
      audio.removeEventListener('error', onError);
      ctxRef.current?.close().catch(() => {});
    };
  }, [src, previewDuration]);

  // Preview clock (no audio file)
  useEffect(() => {
    if (status !== 'missing' || !state.playing) return undefined;
    let raf;
    const tick = () => {
      const t = previewRef.current.offset + (performance.now() - previewRef.current.start) / 1000;
      if (t >= previewDuration) {
        setState((s) => ({ ...s, playing: false, time: previewDuration }));
        return;
      }
      setState((s) => ({ ...s, time: t }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [status, state.playing, previewDuration]);

  useEffect(() => {
    onPlayingChange?.(state.playing && status === 'ready');
  }, [state.playing, status, onPlayingChange]);
  useEffect(() => () => onPlayingChange?.(false), [onPlayingChange]);

  const ensureAnalyser = () => {
    if (analyserRef.current || !window.AudioContext) return;
    try {
      const ctx = new AudioContext();
      const source = ctx.createMediaElementSource(audioRef.current);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      ctxRef.current = ctx;
      analyserRef.current = analyser;
    } catch {
      /* visualiser falls back to a gentle simulated wave */
    }
  };

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (status === 'missing') {
      if (!previewWhenMissing) return;
      setState((s) => {
        const restart = s.time >= previewDuration;
        previewRef.current = { start: performance.now(), offset: restart ? 0 : s.time };
        return { ...s, playing: !s.playing, time: restart ? 0 : s.time };
      });
      return;
    }
    if (audio.paused) {
      ensureAnalyser();
      ctxRef.current?.resume();
      audio.play().then(
        () => setState((s) => ({ ...s, playing: true })),
        () => setState((s) => ({ ...s, playing: false })),
      );
    } else {
      audio.pause();
      setState((s) => ({ ...s, playing: false }));
    }
  }, [status, previewWhenMissing, previewDuration]);

  const seek = useCallback(
    (t) => {
      if (status === 'missing') {
        previewRef.current = { start: performance.now(), offset: t };
        setState((s) => ({ ...s, time: t }));
      } else if (audioRef.current) {
        audioRef.current.currentTime = t;
        setState((s) => ({ ...s, time: t }));
      }
    },
    [status],
  );

  return { ...state, toggle, seek, analyserRef };
}

/** Glowing equalizer: real frequency data when available, a soft simulated wave otherwise. */
function Equalizer({ playing, analyserRef }) {
  const barsRef = useRef([]);
  useEffect(() => {
    let raf;
    const data = new Uint8Array(64);
    const draw = (now) => {
      const analyser = analyserRef.current;
      if (playing && analyser) analyser.getByteFrequencyData(data);
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        let v;
        if (!playing) v = 0.12 + 0.06 * Math.sin(i * 0.7);
        else if (analyser) v = Math.max(0.08, data[Math.floor((i / BARS) * 40) + 1] / 255);
        else v = 0.25 + 0.55 * Math.abs(Math.sin(now / 260 + i * 0.55) * Math.cos(now / 410 + i * 0.23));
        bar.style.transform = `scaleY(${v.toFixed(3)})`;
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [playing, analyserRef]);

  return (
    <div className="flex h-16 items-center justify-between gap-[3px]" aria-hidden="true">
      {Array.from({ length: BARS }, (_, i) => (
        <span
          key={i}
          ref={(el) => (barsRef.current[i] = el)}
          className="block h-full w-full origin-center rounded-full transition-transform duration-75"
          style={{
            background: 'linear-gradient(180deg,#f3d9a4,#f6b8c4 50%,#c9627c)',
            boxShadow: playing ? '0 0 10px rgba(246,184,196,.55)' : 'none',
            transform: 'scaleY(.15)',
          }}
        />
      ))}
    </div>
  );
}

/** Premium vinyl + phone-style voice-note player. */
export default function VoicePlayerMockup({ player, title, subtitle, cover, previewNote }) {
  const { playing, time, duration, toggle, seek, analyserRef, status } = player;
  const [ripples, setRipples] = useState([]);
  const progress = duration ? Math.min(1, time / duration) : 0;

  const press = () => {
    setRipples((r) => [...r, Date.now()]);
    toggle();
  };

  return (
    <div className="glass relative w-full max-w-sm overflow-hidden rounded-[34px] p-5 sm:p-6">
      {/* phone notch */}
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-white/15" />

      {/* Vinyl */}
      <div className="relative mx-auto aspect-square w-[52%] sm:w-[68%]">
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{ rotate: playing ? 360 : 0 }}
          transition={playing ? { duration: 6, ease: 'linear', repeat: Infinity } : { duration: 0.8 }}
          style={{
            background:
              'repeating-radial-gradient(circle, #121016 0 2px, #1d1922 2px 3px), radial-gradient(circle, #222 0, #000 70%)',
            boxShadow: '0 30px 60px -20px rgba(0,0,0,.9), inset 0 0 0 2px rgba(255,255,255,.05)',
          }}
        >
          <span className="absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 30deg, transparent 0 20%, rgba(255,255,255,.12) 25%, transparent 32% 70%, rgba(255,255,255,.08) 75%, transparent 80%)' }} />
          <div className="absolute inset-[30%] overflow-hidden rounded-full ring-2 ring-champagne/70">
            <img src={cover} alt="" className="h-full w-full object-cover" />
          </div>
          <span className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-obsidian ring-1 ring-white/30" />
        </motion.div>
        {/* tone arm */}
        <motion.div
          className="absolute -top-2 -right-3 h-[60%] w-2 origin-top rounded-full bg-gradient-to-b from-champagne to-[#a98b56]"
          animate={{ rotate: playing ? 24 : 6 }}
          transition={{ type: 'spring', stiffness: 80, damping: 12 }}
          style={{ boxShadow: '0 4px 12px rgba(0,0,0,.6)' }}
        />
      </div>

      <div className="mt-5 flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-rose/15 text-rose">
          <Mic size={14} />
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-xl leading-tight font-semibold">{title}</p>
          <p className="text-xs text-ivory/50">{subtitle}</p>
        </div>
      </div>

      <div className="mt-4">
        <Equalizer playing={playing} analyserRef={analyserRef} />
      </div>

      {/* Scrubber */}
      <div className="mt-3">
        <div className="relative h-5">
          <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-white/10" />
          <div
            className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-rose to-champagne shadow-[0_0_12px_rgba(246,184,196,.7)]"
            style={{ width: `${progress * 100}%` }}
          />
          <div
            className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(243,217,164,.9)]"
            style={{ left: `${progress * 100}%` }}
          />
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={Math.min(time, duration || 0)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Seek voice note"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            disabled={!duration}
          />
        </div>
        <div className="mt-1 flex justify-between font-mono text-[0.7rem] text-ivory/55">
          <span>{formatTime(time)}</span>
          <span>{status === 'loading' ? '--:--' : formatTime(duration)}</span>
        </div>
      </div>

      {/* Play button */}
      <div className="mt-3 flex justify-center">
        <motion.button
          type="button"
          onClick={press}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.88 }}
          transition={{ type: 'spring', stiffness: 400, damping: 14 }}
          aria-label={playing ? 'Pause voice note' : 'Play voice note'}
          className="relative grid h-16 w-16 place-items-center rounded-full text-[#2a1620]"
          style={{ background: 'linear-gradient(135deg,#f6b8c4,#f3d9a4)', boxShadow: '0 12px 34px -6px rgba(246,184,196,.75)' }}
        >
          <AnimatePresence>
            {ripples.map((id) => (
              <motion.span
                key={id}
                className="absolute inset-0 rounded-full border-2 border-rose"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                onAnimationComplete={() => setRipples((r) => r.filter((x) => x !== id))}
              />
            ))}
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={playing ? 'pause' : 'play'} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.15 }}>
              {playing ? <Pause size={26} fill="currentColor" /> : <Play size={26} fill="currentColor" className="ml-1" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {status === 'missing' && previewNote && <p className="mt-4 text-center text-[0.7rem] leading-relaxed text-ivory/45">{previewNote}</p>}
    </div>
  );
}
