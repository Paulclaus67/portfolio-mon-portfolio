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
    detail: "Pour mon stage de fin d’études, j’ai repris l’interface d’un outil utilisé par des ingénieurs réseau. Avec l’équipe, j’ai travaillé sur la lisibilité des paramètres de configuration et migré l’interface vers PySide6.",
  },
  {
    company: "Milla & Partner",
    date: "2023 – 2024",
    role: "Assistant IA pour l’accueil des nouveaux arrivants.",
    detail: "À Stuttgart, j’ai recueilli les questions qui revenaient souvent auprès des RH. J’ai travaillé sur les données internes et les consignes données au modèle, puis intégré l’assistant à une interface web.",
  },
  {
    company: "Électricité de Strasbourg",
    date: "2023",
    role: "Refonte du catalogue interne, des ateliers à la mise en production.",
    detail: "J’ai animé des ateliers avec les équipes qui tenaient à jour le catalogue de matériel. J’ai repris l’interface d’administration et la gestion des données en JavaScript, PHP et SQL, puis accompagné la mise en production.",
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
    detail: "J’ai modélisé les tickets, les utilisateurs et les services d’une équipe informatique. L’API REST gère la création, les filtres et la pagination. Les tests unitaires des services métier sont lancés par GitHub Actions.",
    action: "Essayer la démo",
  },
  {
    key: "fitforge",
    name: "FitForge",
    type: "Projet personnel",
    short: "Suivi d’entraînement hors ligne",
    summary: "Une application pour noter ses séries, planifier une séance et suivre sa progression, même sans réseau.",
    stack: "React   /   TypeScript   /   Prisma",
    detail: "J’ai rendu l’application installable sur téléphone avec un service worker pour le mode hors ligne. Les graphiques de progression utilisent Chart.js. Côté serveur, une API Express accède aux données via Prisma.",
    url: github + "/Fit-Forge-Muscu",
    link: "Voir le code sur GitHub",
  },
  {
    key: "servance",
    name: "Gîte de Servance",
    type: "Projet client",
    short: "Site d’un gîte dans les Vosges",
    summary: "Un site pour visiter le gîte en photos, consulter les disponibilités et joindre le propriétaire.",
    stack: "WordPress   /   HTML   /   CSS",
    detail: "Le propriétaire devait pouvoir mettre le site à jour lui-même. J’ai adapté un thème WordPress, intégré le calendrier et la galerie, puis je l’ai formé à la gestion des disponibilités.",
  },
];

export const skills = [
  { title: "Développement", lines: ["C# · ASP.NET Core · Python", "API REST · SQL"], demo: true, label: "Essayer IncidentFlow" },
  { title: "Interfaces", lines: ["React · Next.js · TypeScript", "PySide6 · Tailwind CSS"], href: "#thales", label: "Voir le travail chez Thales" },
  { title: "Outils et méthodes", lines: ["Git · Docker · GitHub Actions", "Tests unitaires · Agile"], href: github + "/Fit-Forge-Muscu", label: "Code de FitForge" },
];
