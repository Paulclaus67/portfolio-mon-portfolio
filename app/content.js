import { experiences, projects, title, description } from "./data";

const jobs = [
  ["Since March 2026", "At Actimage, I build and maintain web applications for Euro Information using C# and ASP.NET Core."],
  ["Feb – Aug 2025", "I worked with network engineers in Gennevilliers to make critical settings easier to check. I migrated the Python configuration tool’s interface to PySide6."],
  ["Sep 2023 – Jan 2024", "In Stuttgart, I interviewed HR staff about common onboarding questions and integrated an AI assistant into a web interface."],
  ["2023", "I ran workshops with staff and rebuilt the equipment catalogue’s administration interface in PHP, JavaScript and SQL. I returned after my internship to help launch it."],
  ["Apr – Jul 2022", "I used Bash scripts to automate part of an antivirus rollout across 600 devices and helped users remotely via TeamViewer."],
];
export const englishJobs = experiences.map((job, i) => ({...job, date: jobs[i][0], detail: jobs[i][1]}));

const translations = {
  pixelcheck: {
    type: "Personal project · AI agent",
    summary: "After a release, a button can look exactly the same and stop responding to clicks. I built PixelCheck to test what visitors can actually do on a website.",
    detail: "I give the agent a URL and a task. At each step, the model reads the screenshot and the available controls. Playwright carries out the selected action and checks the result in the browser.",
    link: "Try PixelCheck",
  },
  incidentflow: {
    summary: "A stock export fails just before the truck arrives. Who takes the ticket, and when is it due?",
    detail: "I separated the business rules into C# services to test them independently of the UI. GitHub Actions runs the unit tests on each push.",
  },
  fitforge: {
    summary: "A call interrupts a workout. FitForge remembers the current exercise and set so you can pick up where you left off.",
    detail: "I save the current session on the device. When the workout reopens, the app restores the exercise, set and start time. Chart.js plots the duration of previous sessions.",
    link: "GitHub",
  },
  servance: {
    name: "Maison de Servance", type: "Client project · Vosges, France",
    summary: "The owner wanted to update the holiday home’s availability himself.",
    detail: "I adapted a WordPress theme, added a calendar and photo gallery, then showed the owner how to manage bookings.",
    link: "Visit the website",
  },
};

export function projectList(en) {
  return en ? projects.map(p => ({...p, type: "Personal project", ...translations[p.key]})) : projects;
}
export function casePath(key, en) {
  return (en ? "/en/projects/" : "/projets/") + key;
}

const caseDescriptions = {
  pixelcheck: [
    "PixelCheck, l’agent IA de Paul Claus, teste un parcours web à partir d’une URL et d’une consigne. Découvrez les captures et les vérifications avec Playwright.",
    "PixelCheck is an AI agent built by Paul Claus. See how it uses a vision model and Playwright to test a website from a URL and a plain-language task.",
  ],
  incidentflow: [
    "IncidentFlow, gestion de tickets en C# et ASP.NET Core. Démonstration interactive, règles de priorité et architecture SQL par Paul Claus à Strasbourg.",
    "Explore IncidentFlow, Paul Claus’s C# and ASP.NET Core ticketing project. Try the interactive demo and see how priorities, deadlines and SQL storage fit together.",
  ],
  fitforge: [
    "FitForge, carnet de musculation développé par Paul Claus avec React et TypeScript. Planning, reprise de séance et suivi des durées sur mobile.",
    "FitForge is a React and TypeScript workout log by Paul Claus. Explore mobile screens, session recovery and workout duration charts.",
  ],
  servance: [
    "Site WordPress de la Maison de Servance dans les Vosges saônoises. Paul Claus présente la galerie et le calendrier géré directement par le propriétaire.",
    "A WordPress project for Maison de Servance, a French holiday home. See the photo gallery and the availability calendar managed by the owner.",
  ],
};

export function alternatesFor(key) {
  const fr = key ? casePath(key, false) : "/";
  const en = key ? casePath(key, true) : "/en";
  return { fr, en, "x-default": fr };
}

export function pageMeta(en, project) {
  const languages = alternatesFor(project?.key);
  const path = en ? languages.en : languages.fr;
  const heading = project ? project.name + " · Paul Claus" : en ? "Paul Claus — .NET consultant and C# developer in Strasbourg" : title;
  const summary = project ? caseDescriptions[project.key][en ? 1 : 0] : en ? "Paul Claus, C# developer and .NET consultant based in Strasbourg, France. Discover my work at Actimage, ASP.NET Core projects and interactive ticket demo." : description;
  const images = project?.key === "pixelcheck"
    ? [{ url: "/captures/pixelcheck.png", width: 1280, height: 800, alt: en ? "PixelCheck web testing agent" : "PixelCheck, agent IA de test web" }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Paul Claus · .NET · Strasbourg" }];
  return {
    title: heading, description: summary,
    alternates: { canonical: path, languages },
    openGraph: { images, title: heading, description: summary, url: path, siteName: "Paul Claus", alternateLocale: en ? "fr_FR" : "en_GB", locale: en ? "en_GB" : "fr_FR", type: "website" },
    twitter: { images, card: "summary_large_image", title: heading, description: summary },
  };
}
