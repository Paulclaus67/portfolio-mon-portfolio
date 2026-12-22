export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-mon-portfolio.vercel.app"
).origin;
export const title = "Paul Claus — Consultant .NET et développeur C# à Strasbourg";
export const description = "Je développe des applications métier chez Actimage pour Euro Information. Découvrez mon parcours, mes projets et une démonstration interactive de gestion d’incidents.";
export const email = "paul.claus@viacesi.fr";
export const linkedin = "https://www.linkedin.com/in/paul-claus/";
export const github = "https://github.com/Paulclaus67";
export const cv = "/Paul_Claus_CV.pdf";

export const experiences = [
  {
    company: "Actimage",
    date: "Mars 2026 – auj.",
    detail: "En mission chez Euro Information, je développe et maintiens des applications web en C# et ASP.NET Core.",
  },
  {
    id: "thales",
    company: "Thales",
    date: "2025",
    detail: "Les ingénieurs réseau devaient repérer les paramètres critiques dans un outil qu’ils utilisaient tous les jours. Pendant mon stage de fin d’études, j’ai retravaillé leur présentation avec eux et migré l’interface vers PySide6.",
  },
  {
    id: "milla",
    company: "Milla & Partner",
    date: "2023 – 2024",
    detail: "À Stuttgart, les nouveaux arrivants posaient souvent les mêmes questions aux RH. J’ai défini avec les équipes les sujets que l’assistant pouvait traiter, adapté ses consignes et intégré le modèle à une interface web.",
  },
  {
    id: "catalogue",
    company: "Électricité de Strasbourg",
    date: "2023",
    detail: "Les équipes avaient du mal à tenir le catalogue à jour. J’ai animé des ateliers avec elles, repris l’interface d’administration en JavaScript, PHP et SQL, puis accompagné la mise en production.",
  },
  {
    company: "Groupe Schertz",
    date: "Stage",
    detail: "J’ai automatisé une partie du déploiement avec des scripts Bash et accompagné les utilisateurs à distance avec TeamViewer.",
  },
];

export const projects = [
  {
    key: "incidentflow",
    name: "IncidentFlow",
    type: "Projet personnel",
    summary: "Un export de stock échoue peu avant le départ du camion. Qui s’en occupe et dans quel délai ?",
    stack: "C# · ASP.NET Core · SQL",
    detail: "J’ai séparé les règles métier de l’interface pour les tester indépendamment. GitHub Actions lance les tests unitaires à chaque envoi de code.",
  },
  {
    key: "fitforge",
    name: "FitForge",
    capture: {
      src: "/captures/fitforge.jpg",
      width: 89,
      height: 160,
      alt: "Écran d’accueil de FitForge sur téléphone, avec la séance du jour et le raccourci pour démarrer un entraînement.",
    },
    type: "Projet personnel",
    summary: "À la salle, combien de répétitions avais-je faites la semaine dernière ? Le carnet permet de retrouver ses séries et d’en noter de nouvelles, même sans réseau.",
    stack: "React · TypeScript · Express · Prisma",
    detail: "J’ai utilisé un service worker pour accéder au carnet sans réseau. Les graphiques Chart.js permettent de comparer les séances.",
    url: github + "/Fit-Forge-Muscu",
    link: "GitHub",
  },
  {
    key: "servance",
    capture: {
      src: "/captures/maison-de-servance.png",
      width: 1904,
      height: 911,
      alt: "Accueil de la Maison de Servance, avec le menu, la galerie et l’accès aux tarifs et disponibilités.",
    },
    url: "https://maison-de-servance.fr/",
    link: "Visiter le gîte",
    name: "Gîte de Servance",
    type: "Projet client · Vosges saônoises",
    summary: "Le propriétaire voulait gérer lui-même les disponibilités de la maison.",
    stack: "WordPress · HTML · CSS",
    detail: "J’ai adapté un thème WordPress, intégré le calendrier et la galerie, puis je l’ai formé à la gestion des disponibilités.",
  },
];
