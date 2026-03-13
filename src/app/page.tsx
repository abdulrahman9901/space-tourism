export default function Home() {
  return (
    <section className="flex flex-col justify-end min-h-[85vh] px-6 md:px-10 lg:px-24 py-16 lg:py-32 pl-[165px] pr-[165px]">
      <div className="flex flex-col gap-16 items-center justify-center lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:justify-start">
        <div className="space-y-6 max-w-xl w-full text-center lg:w-auto lg:text-left">
          <p className="uppercase tracking-[4.75px] text-sm text-zinc-400">
            So, you want to travel to
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-[150px] leading-none text-white">
            Space
          </h1>
          <p className="text-[15px] md:text-base leading-relaxed text-zinc-300 max-w-md mx-auto lg:mx-0">
            Let’s face it; if you want to go to space, you might as well genuinely go to
            outer space and not hover kind of on the edge of it. Well sit back, and relax
            because we’ll give you a truly out of this world experience!
          </p>
        </div>
        <div className="flex justify-center lg:justify-end m-auto">
          <button
            className="
              relative z-10
              flex items-center justify-center
              w-40 h-40 md:w-52 md:h-52
              rounded-full bg-white text-black
              text-lg md:text-2xl uppercase tracking-[2px]
              transition-shadow duration-300
              shadow-[0_0_0_0_rgba(255,255,255,0.1)]
              hover:shadow-[0_0_0_80px_rgba(255,255,255,0.1)]
              focus-visible:outline-none
              focus-visible:ring-4 focus-visible:ring-white/50
            "
          >
            Explore
          </button>
        </div>
      </div>
    </section>
  );
}
