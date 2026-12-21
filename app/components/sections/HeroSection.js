import MainNav from "../MainNav";
import { CvLink, LinkLine } from "../Links";

export default function HeroSection() {
  return (
    <section id="introduction" className="hero" aria-labelledby="name">
      <div aria-hidden="true" className="panorama">
        <div className="stars" />
        <div className="lit-windows" />
        <div className="ripples" />
      </div>
      <MainNav />
      <div className="intro">
        <p className="pixel-label">Strasbourg, France</p>
        <h1 id="name">Paul Claus</h1>
        <p className="profession">Consultant .NET et développeur C#</p>
        <p className="intro-detail">Je développe des applications métier chez Actimage.</p>
        <div className="intro-links">
          <LinkLine href="#projets">Voir mes projets</LinkLine>
          <CvLink />
        </div>
      </div>
    </section>
  );
}
