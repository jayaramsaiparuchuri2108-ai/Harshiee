import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

/** Minimal floating progress indicator: one dot per screen, active one stretches into a pill. */
export default function ProgressStepper({ screens, current, maxReachable, onJump }) {
  return (
    <nav
      aria-label="Surprise progress"
      className="glass pointer-events-auto flex items-center gap-1.5 rounded-full px-3 py-2"
    >
      {screens.map((screen, index) => {
        const active = index === current;
        const locked = index > maxReachable;
        return (
          <button
            key={screen.id}
            type="button"
            disabled={locked}
            onClick={() => onJump(index)}
            aria-label={`${screen.label}${locked ? ' (locked)' : ''}`}
            aria-current={active ? 'step' : undefined}
            title={screen.label}
            className="group relative flex h-5 items-center justify-center disabled:cursor-not-allowed"
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className="block h-1.5 rounded-full"
              style={{
                width: active ? 26 : 6,
                background: active
                  ? 'linear-gradient(90deg,#f6b8c4,#f3d9a4)'
                  : index < current
                    ? 'rgba(246,184,196,.65)'
                    : 'rgba(255,255,255,.22)',
                boxShadow: active ? '0 0 12px rgba(246,184,196,.8)' : 'none',
              }}
            />
            {locked && index === maxReachable + 1 && (
              <Lock className="absolute -top-3.5 h-2.5 w-2.5 text-champagne/70" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
