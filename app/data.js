export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-mon-portfolio.vercel.app"
).origin;
export const title = "Paul Claus — Consultant .NET et développeur C# à Strasbourg";
export const description = "Paul Claus, développeur C# et consultant .NET à Strasbourg, en Alsace. Parcours chez Actimage, projets ASP.NET Core et démonstration de gestion d’incidents.";
export const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "paul.claus@viacesi.fr";
export const linkedin = "https://www.linkedin.com/in/paul-claus/";
export const github = "https://github.com/Paulclaus67";
export const cv = "/Paul_Claus_CV.pdf";

export const experiences = [
  {
    company: "Actimage",
    date: "Depuis mars 2026",
    detail: "En mission chez Euro Information, je développe et maintiens des applications web en C# et ASP.NET Core.",
  },
  {
    id: "thales",
    company: "Thales",
    date: "Fév. – août 2025",
    detail: "À Gennevilliers, les ingénieurs réseau devaient repérer les paramètres critiques dans leur outil de configuration. Pendant mon stage de fin d’études, j’ai revu avec eux l’ordre des informations et migré l’interface Python vers PySide6.",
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
    date: "Avr. – juil. 2022",
    detail: "Pendant mon stage en administration système, j’ai automatisé une partie du déploiement avec des scripts Bash et accompagné les utilisateurs à distance avec TeamViewer.",
  },
];

export const projects = [
  {
    key: "pixelcheck",
    name: "PixelCheck",
    type: "Projet personnel · Agent IA",
    summary: "Un bouton peut avoir exactement le même aspect après une mise à jour et ne plus répondre au clic. J’ai créé PixelCheck pour tester ce qu’un visiteur peut vraiment faire sur un site.",
    detail: "Je donne à l’agent une URL et une mission. À chaque étape, le modèle analyse la capture et les commandes visibles. Playwright exécute l’action choisie et vérifie le résultat dans le navigateur.",
    stack: "TypeScript · React · Playwright · Workers AI",
    url: "https://pixelcheck.paulclaus.workers.dev/",
    link: "Essayer PixelCheck",
  },
  {
    key: "incidentflow",
    name: "IncidentFlow",
    type: "Projet personnel",
    summary: "Un export de stock échoue peu avant le départ du camion. Qui s’en occupe et dans quel délai ?",
    stack: "C# · ASP.NET Core · SQL",
    detail: "J’ai isolé les règles métier dans des services C# pour les tester sans ouvrir l’interface. GitHub Actions exécute les tests unitaires à chaque envoi de code.",
  },
  {
    key: "fitforge",
    name: "FitForge",
    type: "Projet personnel",
    summary: "Troisième série ou quatrième ? Une interruption suffit pour perdre le fil. J’ai créé FitForge pour retrouver ma séance au bon exercice, même après avoir fermé l’application.",
    stack: "React · TypeScript · Express · Prisma",
    detail: "Je conserve sur le téléphone l’exercice en cours, la série et l’heure de départ. Chart.js permet de comparer la durée des séances terminées.",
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
