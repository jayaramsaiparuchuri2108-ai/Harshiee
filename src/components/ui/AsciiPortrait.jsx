import { memo, useEffect, useRef, useState } from 'react';

const RAMP = " .,:;i1tfLCG08@";
const SCRAMBLE = '01<>/\\{}[]*#%&@$+=~^:;!?';
const CHAR_W = 0.6; // monospace glyph width in em
const LINE_H = 1; // line height in em

/**
 * Converts an image into rows of coloured ASCII cells.
 * Luminance is contrast-stretched (2nd–98th percentile) so the face reads clearly.
 */
export function useAsciiRows(src, cols) {
  const [rows, setRows] = useState(null);
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (cancelled) return;
      const rowCount = Math.round(cols * (img.naturalHeight / img.naturalWidth) * (CHAR_W / LINE_H));
      const canvas = document.createElement('canvas');
      canvas.width = cols;
      canvas.height = rowCount;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, cols, rowCount);
      const { data } = ctx.getImageData(0, 0, cols, rowCount);
      const lums = [];
      for (let i = 0; i < data.length; i += 4) lums.push((0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255);
      const sorted = [...lums].sort((a, b) => a - b);
      const lo = sorted[Math.floor(sorted.length * 0.02)];
      const hi = sorted[Math.floor(sorted.length * 0.98)];
      const out = [];
      for (let y = 0; y < rowCount; y += 1) {
        const row = [];
        for (let x = 0; x < cols; x += 1) {
          const k = y * cols + x;
          const v = Math.min(1, Math.max(0, (lums[k] - lo) / (hi - lo || 1)));
          const ch = RAMP[Math.round(v * (RAMP.length - 1))];
          // Lift colours so they glow on the dark background.
          const lift = (c) => Math.round(70 + c * 0.78);
          row.push({ ch, color: `rgb(${lift(data[k * 4])},${lift(data[k * 4 + 1])},${lift(data[k * 4 + 2])})` });
        }
        out.push(row);
      }
      setRows(out);
    };
    img.onerror = () => !cancelled && setRows([]);
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src, cols]);
  return rows;
}

const Row = memo(function Row({ cells }) {
  return (
    <div>
      {cells.map((cell, i) => (
        <span key={i} style={{ color: cell.color }}>
          {cell.ch}
        </span>
      ))}
    </div>
  );
});

function ScrambleRow({ cells }) {
  const text = cells.map((c) => (c.ch !== ' ' && Math.random() < 0.6 ? SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)] : c.ch)).join('');
  return <div style={{ color: '#fff6e6', textShadow: '0 0 8px #f3d9a4, 0 0 18px #f6b8c4' }}>{text}</div>;
}

/**
 * Draws ASCII rows one by one with a glowing, decoding "typewriter" row.
 * `width` is the pixel width the art should fill; font size is derived from it.
 */
export default function AsciiPortrait({ rows, width, duration = 2800, onDone }) {
  const [revealed, setRevealed] = useState(0);
  const [, setTick] = useState(0);
  const doneRef = useRef(false);
  const cols = rows[0]?.length || 1;
  const fontSize = width / (cols * CHAR_W);

  useEffect(() => {
    if (!rows.length) {
      onDone?.();
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(rows.length);
      const t = setTimeout(() => onDone?.(), 600);
      return () => clearTimeout(t);
    }
    const start = performance.now();
    let raf;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setRevealed(Math.floor(progress * rows.length));
      setTick((t) => t + 1);
      if (progress < 1) raf = requestAnimationFrame(step);
      else if (!doneRef.current) {
        doneRef.current = true;
        setTimeout(() => onDone?.(), 500);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [rows, duration, onDone]);

  return (
    <pre
      aria-hidden="true"
      className="m-0 select-none font-mono font-bold whitespace-pre"
      style={{ fontSize, lineHeight: LINE_H, letterSpacing: 0, width, textShadow: '0 0 6px rgba(246,184,196,.25)' }}
    >
      {rows.map((cells, i) => {
        if (i > revealed) return <div key={i}> </div>;
        if (i === revealed) return <ScrambleRow key={i} cells={cells} />;
        return <Row key={i} cells={cells} />;
      })}
    </pre>
  );
}
