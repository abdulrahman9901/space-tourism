import "@/styles/pages/home.css";

export default function Home() {
  return (
    <div className="page-home">
      <section className="homeHero" aria-labelledby="home-heading">
        <div className="homeHeroInner">
          <div className="homeCopy">
            <p className="homeEyebrow">So, you want to travel to</p>
            <h1 className="homeTitle" id="home-heading">
              Space
            </h1>
            <p className="homeLead">
              Let’s face it; if you want to go to space, you might as well genuinely go to outer space and not
              hover kind of on the edge of it. Well sit back, and relax because we’ll give you a truly out of
              this world experience!
            </p>
          </div>
          <div className="homeExploreWrap">
            <button type="button" className="homeExplore">
              Explore
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
