import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/** A photo tile that tilts toward the pointer with a moving light sheen. */
export default function TiltPhoto({ src, alt, onClick, rotate = 0, style, delay = 0 }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 200, damping: 18 });
  const sy = useSpring(py, { stiffness: 200, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-16, 16]);
  const rotateX = useTransform(sy, [0, 1], [14, -14]);
  const sheen = useTransform([sx, sy], ([x, y]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.45), transparent 55%)`);

  const move = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onPointerMove={move}
      onPointerLeave={reset}
      aria-label={`Open photo: ${alt}`}
      className="absolute [perspective:700px]"
      style={style}
      initial={{ opacity: 0, scale: 0.4, rotate: rotate * 3 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      whileHover={{ scale: 1.14, zIndex: 20, rotate: 0 }}
      whileTap={{ scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18, delay }}
    >
      <motion.span
        className="relative block h-full w-full overflow-hidden rounded-xl border-2 border-white/80 bg-plum shadow-[0_14px_30px_-10px_rgba(0,0,0,.8)]"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        <img src={src} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
        <motion.span className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: sheen }} />
      </motion.span>
    </motion.button>
  );
}
