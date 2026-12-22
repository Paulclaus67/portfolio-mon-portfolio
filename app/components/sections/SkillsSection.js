export default function SkillsSection() {
  return (
    <section id="competences" className="wrap skills" aria-labelledby="skills-heading">
      <div>
        <h2 className="display" id="skills-heading">Compétences</h2>
        <p>Mon environnement principal</p>
        <strong>C# · ASP.NET Core · SQL</strong>
      </div>
      <div>
        <div className="skill-row">
          <h3>Interfaces</h3>
          <p>Python et PySide6 chez Thales, React et TypeScript pour FitForge.</p>
        </div>
        <div className="skill-row">
          <h3>Tests et déploiement</h3>
          <p>Git, Docker et tests unitaires. Sur IncidentFlow, GitHub Actions lance les tests à chaque envoi de code.</p>
        </div>
      </div>
    </section>
  );
}
