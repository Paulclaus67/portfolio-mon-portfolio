import { title, description, email, github, linkedin, siteUrl } from "../data";

const PERSON_NAME = "Paul Claus";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#paul-claus`,
        name: PERSON_NAME,
        url: `${siteUrl}/`,
        image: `${siteUrl}/Paul_PDP_New.jpg`,
        jobTitle: "Consultant .NET et développeur C#",
        worksFor: {
          "@type": "Organization",
          name: "Actimage",
        },
        email: "mailto:" + email,
        sameAs: [github, linkedin],
        knowsAbout: ["C#", "ASP.NET Core", "Applications web", "Développement full-stack", "UX", "Git"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Portfolio Paul Claus",
        description: description,
        inLanguage: "fr-FR",
        publisher: { "@id": `${siteUrl}/#paul-claus` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: `${siteUrl}/`,
        name: title,
        description: description,
        inLanguage: "fr-FR",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#paul-claus` },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
