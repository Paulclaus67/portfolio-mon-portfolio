import { contactEnabled } from "./api/contact/handler.mjs";
import StructuredData from "./components/StructuredData";
import StrasbourgLight from "./components/StrasbourgLight";
import HeroSection from "./components/sections/HeroSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import SkillsSection from "./components/sections/SkillsSection";
import ContactSection from "./components/sections/ContactSection";
import KonamiTrigger from "./components/KonamiTrigger";

export default function Portfolio({ en = false }) {
  return (
    <div className="strasbourg" lang={en ? "en" : "fr"}>
      <StructuredData en={en} />
      <a className="skip" href="#experience">{en ? "Skip to experience" : "Aller au parcours"}</a>
      <main>
        <HeroSection en={en} />
        <ExperienceSection en={en} />
        <ProjectsSection en={en} />
        <SkillsSection en={en} />
      </main>
      <ContactSection en={en} contactEnabled={contactEnabled(process.env.FORMSPREE_FORM_ID)} />
      <StrasbourgLight />
      <KonamiTrigger en={en} />
    </div>
  );
}
