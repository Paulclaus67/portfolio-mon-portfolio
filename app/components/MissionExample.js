export default function MissionExample({ id, en }) {
  if (en) {
    const samples = {
      thales: ["Python interface · Example", "Select the port.", "Read its network and speed together.", "Check both against the expected configuration."],
      milla: ["Onboarding · Sample exchange", "“Where can I find the welcome guide?”", "The model uses its instructions and internal information.", "“Open the HR section of the intranet and select Onboarding.”"],
      catalogue: ["Updating a product · Example", "Before the redesign, the reference and stock level were hard to find.", "The updated form highlights both fields to make quantities easier to check."],
    };
    const [caption, ...steps] = samples[id];
    return <figure className="example">
      <figcaption>{caption}</figcaption>
      <ol className="steps">{steps.map(step => <li key={step}>{step}</li>)}</ol>
    </figure>;
  }
  switch (id) {
    case "thales":
      return (
        <figure className="example">
          <figcaption>Interface Python · Schéma de principe</figcaption>
          <ol className="steps">
            <li><strong>Sélection</strong> · L’ingénieur choisit le port à examiner.</li>
            <li><strong>Lecture</strong> · Le réseau associé et le débit configuré apparaissent ensemble.</li>
            <li><strong>Vérification</strong> · Il peut comparer ces valeurs à la configuration attendue avant de la modifier.</li>
          </ol>
        </figure>
      );
    case "milla":
      return (
        <figure className="example">
          <figcaption>Parcours d’une question · Exemple fictif</figcaption>
          <ol className="steps">
            <li>« Où trouver le livret d’accueil ? »</li>
            <li>Le modèle s’appuie sur les consignes et les informations internes.</li>
            <li>« Ouvre la rubrique RH de l’intranet, puis le dossier Accueil. »</li>
          </ol>
        </figure>
      );
    case "catalogue":
      return (
        <figure className="example">
          <figcaption>Mise à jour d’une référence · Schéma simplifié</figcaption>
          <dl className="changes">
            <dt>Avant</dt>
            <dd>La référence et le stock étaient difficiles à repérer lors de la saisie.</dd>
            <dt>Après</dt>
            <dd>La nouvelle interface met ces deux informations en évidence pour faciliter la vérification des quantités.</dd>
          </dl>
        </figure>
      );
    default:
      return null;
  }
}
