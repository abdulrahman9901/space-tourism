import "@/styles/pages/home.css";

export default function Home() {
  return (
    <div className="page-home">
      <section className="mx-auto flex w-full max-w-[min(100%,var(--layout-frame-max))] min-h-[85vh] flex-col justify-end px-6 pt-12 pb-16 md:px-10 md:py-16 lg:min-h-[var(--layout-page-min-height)] lg:px-[var(--layout-gutter-x)] lg:py-32">
        <div className="mx-auto flex w-full max-w-[var(--layout-content-max)] flex-col items-center justify-center gap-12 md:gap-16 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:justify-items-start lg:gap-20">
          <div className="space-y-4 md:space-y-6 max-w-xl w-full text-center lg:w-auto lg:text-left">
            <p className="font-nav uppercase tracking-[2.7px] md:tracking-[4.75px] text-sm text-[#D0D6F9]">
              So, you want to travel to
            </p>
            <h1 className="font-display text-[80px] leading-[100px] md:text-8xl lg:text-[150px] lg:leading-none text-white">
              Space
            </h1>
            <p className="text-[15px] md:text-base leading-[25px] md:leading-relaxed text-[#D0D6F9] max-w-md mx-auto lg:mx-0">
              Let’s face it; if you want to go to space, you might as well genuinely go to
              outer space and not hover kind of on the edge of it. Well sit back, and relax
              because we’ll give you a truly out of this world experience!
            </p>
          </div>
          <div className="flex justify-center lg:justify-end shrink-0">
            <button
              className="
              relative z-10
              flex items-center justify-center
              w-[150px] h-[150px] md:w-52 md:h-52
              rounded-full bg-white text-black
              font-nav
              text-base md:text-2xl uppercase tracking-[2px]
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
    </div>
  );
}
