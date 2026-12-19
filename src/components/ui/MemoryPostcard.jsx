/** Postcard-style memory card: photo, stamp, chapter label, title and note. */
export default function MemoryPostcard({ moment, index }) {
  return (
    <article className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-gradient-to-br from-[#2a1a3a]/90 to-[#170f22]/95 shadow-[0_30px_60px_-24px_rgba(0,0,0,.9)] transition-transform duration-500 hover:-translate-y-1.5">
      {moment.photo && (
        <div className="relative h-44 overflow-hidden sm:h-52">
          <img src={moment.photo} alt={moment.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#170f22] via-transparent to-transparent" />
          {/* stamp */}
          <div className="absolute top-3 right-3 grid h-14 w-12 rotate-6 place-items-center bg-[#fbf7f1] p-1 shadow-lg" style={{ clipPath: 'polygon(0 4%,4% 0,8% 4%,12% 0,16% 4%,20% 0,24% 4%,28% 0,32% 4%,36% 0,40% 4%,44% 0,48% 4%,52% 0,56% 4%,60% 0,64% 4%,68% 0,72% 4%,76% 0,80% 4%,84% 0,88% 4%,92% 0,96% 4%,100% 0,100% 100%,0 100%)' }}>
            <span className="grid h-full w-full place-items-center border border-rose-deep/40 font-display text-xl text-rose-deep">{['♡', '✿', '✦', '☾', '☼', '✉'][index % 6]}</span>
          </div>
        </div>
      )}
      <div className="relative p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="kicker">{moment.chapter}</span>
          <span className="h-px flex-1 bg-gradient-to-r from-champagne/40 to-transparent" />
          <span className="font-hand text-xl text-rose">{moment.date}</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold sm:text-[1.7rem]">{moment.title}</h3>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-ivory/70">{moment.note}</p>
      </div>
    </article>
  );
}
