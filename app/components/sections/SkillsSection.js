export default function SkillsSection({ en }) {
  return (
    <section id="competences" className="wrap skills" aria-labelledby="skills-heading">
      <div>
        <h2 className="display" id="skills-heading">{en ? "Skills" : "Compétences"}</h2>
        <p>{en ? "My everyday tools" : "Mon environnement principal"}</p>
        <strong>C# · ASP.NET Core · SQL</strong>
      </div>
      <div>
        <div className="skill-row">
          <h3>Interfaces</h3>
          <p>{en ? "Python and PySide6 at Thales, React and TypeScript for FitForge." : "Python et PySide6 chez Thales, React et TypeScript pour FitForge."}</p>
        </div>
        <div className="skill-row">
          <h3>{en ? "Applied AI" : "IA appliquée"}</h3>
          <p>{en ? "For PixelCheck, I connected Gemma 4 and Qwen3-VL to Playwright to turn a written task into browser actions and check the outcome." : "Sur PixelCheck, j’ai relié Gemma 4 et Qwen3-VL à Playwright pour traduire une consigne en actions et contrôler le résultat dans le navigateur."}</p>
        </div>
        <div className="skill-row">
          <h3>{en ? "Testing and deployment" : "Tests et déploiement"}</h3>
          <p>{en ? "Git, Docker and unit testing. GitHub Actions runs tests on each push to IncidentFlow." : "Git, Docker et tests unitaires. Sur IncidentFlow, GitHub Actions lance les tests à chaque envoi de code."}</p>
        </div>
      </div>
    </section>
  );
}
