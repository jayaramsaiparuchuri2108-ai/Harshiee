import { useEffect, useRef } from 'react';

const COLORS = ['246,184,196', '243,217,164', '201,98,124', '255,236,240'];

function heartPath(ctx, x, y, size) {
  const s = size / 16;
  ctx.beginPath();
  ctx.moveTo(x, y + 4 * s);
  ctx.bezierCurveTo(x, y, x - 8 * s, y - 2 * s, x - 8 * s, y + 3 * s);
  ctx.bezierCurveTo(x - 8 * s, y + 8 * s, x, y + 11 * s, x, y + 14 * s);
  ctx.bezierCurveTo(x, y + 11 * s, x + 8 * s, y + 8 * s, x + 8 * s, y + 3 * s);
  ctx.bezierCurveTo(x + 8 * s, y - 2 * s, x, y, x, y + 4 * s);
  ctx.closePath();
}

/** Floating bokeh orbs + hearts that drift upward and ease away from the cursor / touch. */
export default function ParticleBackdrop({ density = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let particles = [];
    let frame = 0;

    const make = (initial) => {
      const heart = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + 40,
        r: heart ? 6 + Math.random() * 8 : 2 + Math.random() * (Math.random() < 0.15 ? 26 : 9),
        vy: 0.12 + Math.random() * 0.38,
        drift: Math.random() * Math.PI * 2,
        ox: 0,
        oy: 0,
        alpha: heart ? 0.25 + Math.random() * 0.35 : 0.08 + Math.random() * 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        heart,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, (width * height) / 18000) * density);
      particles = Array.from({ length: count }, () => make(true));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduced) {
          p.drift += 0.006;
          p.y -= p.vy;
          p.x += Math.sin(p.drift) * 0.25;
          const dx = p.x + p.ox - pointer.x;
          const dy = p.y + p.oy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            const push = (140 - dist) / 140;
            p.ox += (dx / (dist || 1)) * push * 2.2;
            p.oy += (dy / (dist || 1)) * push * 2.2;
          }
          p.ox *= 0.94;
          p.oy *= 0.94;
          if (p.y < -60) Object.assign(p, make(false));
        }
        const x = p.x + p.ox;
        const y = p.y + p.oy;
        if (p.heart) {
          ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
          ctx.shadowColor = `rgba(${p.color},0.8)`;
          ctx.shadowBlur = 12;
          heartPath(ctx, x, y, p.r * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          const g = ctx.createRadialGradient(x, y, 0, x, y, p.r);
          g.addColorStop(0, `rgba(${p.color},${p.alpha})`);
          g.addColorStop(1, `rgba(${p.color},0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(draw);
    };

    const move = (event) => {
      const point = event.touches ? event.touches[0] : event;
      pointer.x = point.clientX;
      pointer.y = point.clientY;
    };
    const leave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    window.addEventListener('touchend', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('pointerleave', leave);
      window.removeEventListener('touchend', leave);
    };
  }, [density]);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />;
}
