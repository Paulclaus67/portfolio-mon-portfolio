import { River } from "../PixelArt";
import MainNav from "../MainNav";
import { CvLink, LinkLine } from "../Links";

export default function HeroSection({ en }) {
  return (
    <section id="introduction" className="hero" aria-labelledby="name">
      <link rel="preload" as="image" href="/strasbourg/nuages.svg" fetchPriority="high" />
      <div aria-hidden="true" className="panorama" data-light="sunset">
        <div className="sky-frame">
          <div className="sky"><span className="clouds" /></div>
          <div className="afterglow" />
        </div>
        <div className="stars" />
        <div className="lit-windows" />
        <div className="ripples" />
        <River />
      </div>
      <MainNav en={en} />
      <div className="intro">
        <p className="pixel-label">Strasbourg, France</p>
        <h1 id="name">Paul Claus</h1>
        <p className="profession">{en ? ".NET consultant & C# developer" : "Consultant .NET & développeur C#"}</p>
        <p className="intro-detail">{en ? "At Actimage, working with Euro\u00a0Information." : "Chez Actimage, en mission pour Euro\u00a0Information."}</p>
        <div className="intro-links">
          <LinkLine href="#projets">{en ? "View projects" : "Voir mes projets"}</LinkLine>
          <CvLink en={en} />
        </div>
      </div>
    </section>
  );
}
