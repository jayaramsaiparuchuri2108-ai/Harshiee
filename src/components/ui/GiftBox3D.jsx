import { motion } from 'framer-motion';

function Face({ w, h, transform, style, children, className = '' }) {
  return (
    <div
      className={`absolute ${className}`}
      style={{ width: w, height: h, left: `calc(50% - ${w / 2}px)`, top: `calc(50% - ${h / 2}px)`, transform, backfaceVisibility: 'hidden', ...style }}
    >
      {children}
    </div>
  );
}

/** A box (w × h × d) built from real CSS 3D faces. `faces` maps face name → style. */
function Cuboid({ w, h, d, faces, ribbon }) {
  const strip = (len, vertical = true) => (
    <span
      className="absolute"
      style={
        vertical
          ? { left: '50%', top: 0, width: len, height: '100%', transform: 'translateX(-50%)', background: ribbon }
          : { top: '50%', left: 0, height: len, width: '100%', transform: 'translateY(-50%)', background: ribbon }
      }
    />
  );
  const band = Math.max(10, w * 0.14);
  return (
    <>
      <Face w={w} h={h} transform={`translateZ(${d / 2}px)`} style={faces.front}>{strip(band)}</Face>
      <Face w={w} h={h} transform={`rotateY(180deg) translateZ(${d / 2}px)`} style={faces.side}>{strip(band)}</Face>
      <Face w={d} h={h} transform={`rotateY(90deg) translateZ(${w / 2}px)`} style={faces.side}>{strip(band)}</Face>
      <Face w={d} h={h} transform={`rotateY(-90deg) translateZ(${w / 2}px)`} style={faces.side}>{strip(band)}</Face>
      <Face w={w} h={d} transform={`rotateX(90deg) translateZ(${h / 2}px)`} style={faces.top}>
        {strip(band)}
        {strip(band, false)}
      </Face>
      <Face w={w} h={d} transform={`rotateX(-90deg) translateZ(${h / 2}px)`} style={faces.side} />
    </>
  );
}

/**
 * A wrapped gift rendered in CSS 3D. `opened` pops the lid off; idle boxes breathe.
 */
export default function GiftBox3D({ size = 120, colors, ribbon, opened, popping }) {
  const [light, dark] = colors;
  const bodyH = size * 0.78;
  const lidH = size * 0.24;
  const lidW = size * 1.1;
  const body = {
    front: { background: `linear-gradient(160deg, ${light}, ${dark})`, boxShadow: 'inset 0 0 30px rgba(0,0,0,.18)' },
    side: { background: `linear-gradient(160deg, ${dark}, color-mix(in srgb, ${dark} 70%, black))` },
    top: { background: dark },
  };
  const lid = {
    front: { background: `linear-gradient(180deg, color-mix(in srgb, ${light} 85%, white), ${light})`, boxShadow: 'inset 0 -4px 8px rgba(0,0,0,.18)' },
    side: { background: `linear-gradient(180deg, ${light}, ${dark})` },
    top: { background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${light} 70%, white), ${light} 60%)` },
  };

  return (
    <div className="relative" style={{ width: size * 1.6, height: size * 1.7, perspective: 900 }}>
      {/* floor glow + shadow */}
      <div className="absolute bottom-[6%] left-1/2 h-6 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-lg" />
      <div className="absolute bottom-[2%] left-1/2 h-16 w-[90%] -translate-x-1/2 rounded-[50%] blur-2xl" style={{ background: `${light}55` }} />

      <div
        className="absolute bottom-[14%] left-1/2"
        style={{ width: 0, height: 0, transformStyle: 'preserve-3d', transform: 'rotateX(-20deg) rotateY(-32deg)' }}
      >
        {/* body */}
        <div className="absolute" style={{ transformStyle: 'preserve-3d', transform: `translateY(${-bodyH / 2}px)` }}>
          <Cuboid w={size} h={bodyH} d={size} faces={body} ribbon={ribbon} />
          {/* inner glow when open */}
          {opened && (
            <motion.div
              className="absolute rounded-full"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: [0, 1, 0.7], scale: [0.2, 1.4, 1] }}
              transition={{ duration: 1.2 }}
              style={{ width: size, height: size, left: -size / 2, top: -bodyH / 2 - size / 2, background: 'radial-gradient(circle, rgba(255,240,200,.9), transparent 65%)', transform: 'rotateX(90deg)' }}
            />
          )}
        </div>
        {/* lid */}
        <motion.div
          className="absolute"
          style={{ transformStyle: 'preserve-3d' }}
          initial={false}
          animate={
            opened
              ? { y: -bodyH - lidH / 2 - size * 0.9, x: size * 0.35, rotateZ: 24, rotateX: -24, opacity: popping ? 1 : 0 }
              : { y: -bodyH - lidH / 2 + 2, x: 0, rotateZ: 0, rotateX: 0, opacity: 1 }
          }
          transition={opened ? { type: 'spring', stiffness: 160, damping: 11, opacity: { delay: 0.9, duration: 0.5 } } : { type: 'spring', stiffness: 200, damping: 18 }}
        >
          <Cuboid w={lidW} h={lidH} d={lidW} faces={lid} ribbon={ribbon} />
          {/* bow */}
          <div className="absolute" style={{ transformStyle: 'preserve-3d', transform: `translateY(${-lidH / 2}px)` }}>
            {[-1, 1].map((side) => (
              <span
                key={side}
                className="absolute rounded-[50%]"
                style={{
                  width: size * 0.36,
                  height: size * 0.24,
                  left: side < 0 ? -size * 0.34 : -size * 0.02,
                  top: -size * 0.24,
                  border: `${Math.max(6, size * 0.07)}px solid ${ribbon}`,
                  transform: `rotate(${side * 28}deg)`,
                  boxShadow: 'inset 0 2px 4px rgba(255,255,255,.4), 0 4px 8px rgba(0,0,0,.3)',
                }}
              />
            ))}
            <span className="absolute rounded-full" style={{ width: size * 0.14, height: size * 0.14, left: -size * 0.07, top: -size * 0.14, background: ribbon, boxShadow: '0 2px 6px rgba(0,0,0,.35)' }} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
