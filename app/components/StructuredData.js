import { email, github, linkedin, siteUrl } from "../data";
import { pageMeta } from "../content";

export default function StructuredData({ en, project }) {
  const page = pageMeta(en, project);
  const url = new URL(page.alternates.canonical, siteUrl).href;
  const person = { "@id": siteUrl + "/#paul-claus" };
  const website = { "@id": siteUrl + "/#website" };
  const language = en ? "en" : "fr-FR";
  const graph = [
    {
      "@type": "Person",
      ...person,
      name: "Paul Claus",
      url: siteUrl + "/",
      image: siteUrl + "/Paul_PDP_New.jpg",
      jobTitle: en ? ".NET consultant and C# developer" : "Consultant .NET et développeur C#",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Strasbourg",
        addressRegion: "Grand Est",
        addressCountry: "FR",
      },
      worksFor: { "@type": "Organization", name: "Actimage" },
      email: "mailto:" + email,
      sameAs: [github, linkedin],
      knowsAbout: ["C#", ".NET", "ASP.NET Core", "SQL", "React", "TypeScript", "Python"],
    },
    {
      "@type": "WebSite",
      ...website,
      url: siteUrl + "/",
      name: "Paul Claus",
      inLanguage: ["fr-FR", "en"],
      publisher: person,
    },
    {
      "@type": project ? "WebPage" : "ProfilePage",
      "@id": url + "#page",
      url,
      name: page.title,
      description: page.description,
      inLanguage: language,
      isPartOf: website,
      mainEntity: project ? {
        "@type": "CreativeWork",
        "@id": siteUrl + page.alternates.languages.fr + "#project",
        name: project.name,
        description: page.description,
        creator: person,
        url,
        keywords: project.stack.split(" · "),
      } : person,
    },
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
