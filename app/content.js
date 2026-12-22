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

export function pageMeta(en, project) {
  const path = lang => project ? casePath(project.key, lang) : lang ? "/en" : "/";
  const heading = project ? project.name + " · Paul Claus" : en ? "Paul Claus — .NET consultant and C# developer in Strasbourg" : title;
  const summary = project?.summary || (en ? "I build business applications at Actimage for Euro Information. Explore my experience, projects and interactive ticket demo." : description);
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Paul Claus · .NET · Strasbourg" }];
  return {
    title: heading, description: summary,
    alternates: { canonical: path(en), languages: { fr: path(false), en: path(true) } },
    openGraph: { images, title: heading, description: summary, url: path(en), locale: en ? "en_GB" : "fr_FR", type: "website" },
    twitter: { images, card: "summary_large_image", title: heading, description: summary },
  };
}
