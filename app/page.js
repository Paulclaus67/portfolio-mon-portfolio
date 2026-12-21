import HeroSection from "./components/sections/HeroSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import SkillsSection from "./components/sections/SkillsSection";
import ContactSection from "./components/sections/ContactSection";
import KonamiTrigger from "./components/KonamiTrigger";

export default function Home() {
  return (
    <>
      <a className="skip" href="#experience">Aller au parcours</a>
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
      </main>
      <ContactSection />
      <KonamiTrigger />
    </>
  );
}
