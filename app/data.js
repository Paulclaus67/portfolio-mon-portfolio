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
    company: "Actimage · Euro Information",
    date: "Depuis 2026",
    role: "Consultant .NET sur des applications métier.",
    detail: "Depuis mars 2026, je travaille chez Actimage en CDI, en mission pour Euro Information. Je développe de nouvelles fonctionnalités et j’assure la maintenance d’applications web en C# et ASP.NET Core.",
  },
  {
    id: "thales",
    company: "Thales",
    date: "2025",
    role: "Refonte d’un outil de configuration réseau en Python.",
    detail: "Les ingénieurs réseau devaient repérer les paramètres critiques dans un outil qu’ils utilisaient tous les jours. Pendant mon stage de fin d’études, j’ai retravaillé leur présentation avec eux et migré l’interface vers PySide6.",
  },
  {
    id: "milla",
    company: "Milla & Partner",
    date: "2023 – 2024",
    role: "Assistant IA pour l’accueil des nouveaux arrivants.",
    detail: "À Stuttgart, les nouveaux arrivants posaient souvent les mêmes questions aux RH. J’ai défini avec les équipes les sujets que l’assistant pouvait traiter, adapté ses consignes et intégré le modèle à une interface web.",
  },
  {
    id: "catalogue",
    company: "Électricité de Strasbourg",
    date: "2023",
    role: "Refonte du catalogue interne, des ateliers à la mise en production.",
    detail: "Les équipes avaient du mal à tenir le catalogue à jour. J’ai animé des ateliers avec elles, repris l’interface d’administration en JavaScript, PHP et SQL, puis accompagné la mise en production.",
  },
  {
    company: "Groupe Schertz",
    date: "Stage",
    role: "Déploiement d’un antivirus sur plus de 600 postes.",
    detail: "J’ai automatisé une partie du déploiement avec des scripts Bash et accompagné les utilisateurs à distance avec TeamViewer.",
  },
];

export const projects = [
  {
    key: "atelier",
    name: "IncidentFlow",
    type: "Projet personnel",
    short: "Gestion des incidents informatiques",
    summary: "Une application pour affecter les tickets, suivre les priorités et les délais de résolution.",
    stack: "C#   /   ASP.NET Core   /   SQL",
    detail: "J’ai séparé les règles métier de l’interface pour les tester indépendamment. GitHub Actions lance les tests unitaires à chaque envoi de code.",
    action: "Essayer la démo",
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
    short: "Suivi d’entraînement hors ligne",
    summary: "À la salle, on peut noter ses séries sans réseau et comparer sa séance à celle de la semaine précédente.",
    action: "Explorer une séance",
    stack: "React   /   TypeScript   /   Express   /   Prisma",
    detail: "J’ai utilisé un service worker pour accéder au carnet sans réseau. Les graphiques Chart.js permettent de comparer les séances.",
    url: github + "/Fit-Forge-Muscu",
    link: "Voir le code sur GitHub",
  },
  {
    key: "servance",
    capture: {
      src: "/captures/maison-de-servance.png",
      width: 1904,
      height: 911,
      alt: "Accueil de la Maison de Servance, avec le menu, la galerie et l’accès aux tarifs et disponibilités.",
    },
    action: "Découvrir la réalisation",
    url: "https://maison-de-servance.fr/",
    link: "Visiter la Maison de Servance",
    name: "Gîte de Servance",
    type: "Projet client",
    short: "Location dans les Vosges saônoises",
    summary: "Les visiteurs peuvent parcourir la galerie de la maison, vérifier les disponibilités et contacter le propriétaire.",
    stack: "WordPress   /   HTML   /   CSS",
    detail: "Le propriétaire devait pouvoir mettre le site à jour lui-même. J’ai adapté un thème WordPress, intégré le calendrier et la galerie, puis je l’ai formé à la gestion des disponibilités.",
  },
];

export const skills = [
  { title: "Développement", lines: ["C# · ASP.NET Core · Python", "API REST · SQL"], demo: true, label: "Essayer IncidentFlow" },
  { title: "Interfaces", lines: ["React · Next.js · TypeScript", "PySide6 · Tailwind CSS"], href: "#thales", label: "Voir le travail chez Thales" },
  { title: "Outils et méthodes", lines: ["Git · Docker · GitHub Actions", "Tests unitaires · Agile"], href: github + "/Fit-Forge-Muscu", label: "Code de FitForge" },
];
