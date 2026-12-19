import { motion } from 'framer-motion';

/** Polaroid print: thick white frame, photo, handwritten caption and date. */
export default function PolaroidFrame({ src, alt, caption, date, className = '', imgClassName = '', ...rest }) {
  return (
    <motion.figure
      className={`relative m-0 rounded-[6px] bg-[#fbf7f1] p-3 pb-4 shadow-[0_40px_80px_-24px_rgba(0,0,0,.85),0_2px_0_rgba(255,255,255,.6)_inset] sm:p-4 sm:pb-5 ${className}`}
      {...rest}
    >
      {/* tape */}
      <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-2deg] bg-champagne/70 shadow-sm" style={{ clipPath: 'polygon(3% 0,100% 6%,97% 100%,0 92%)' }} />
      <div className="relative overflow-hidden bg-black">
        <img src={src} alt={alt} draggable={false} className={`block select-none ${imgClassName}`} />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.14),transparent_40%)]" />
      </div>
      {(caption || date) && (
        <figcaption className="mt-3 flex items-end justify-between gap-3 px-1 font-hand text-[#3b2433]">
          <span className="text-2xl leading-none sm:text-[1.7rem]">{caption}</span>
          {date && <span className="shrink-0 text-lg leading-none text-[#9c6f86]">{date}</span>}
        </figcaption>
      )}
    </motion.figure>
  );
}
