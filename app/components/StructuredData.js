import { title, description, email, github, linkedin } from "../data";

const SITE_URL = "https://paul-claus.fr";
const PERSON_NAME = "Paul Claus";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#paul-claus`,
        name: PERSON_NAME,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/Paul_PDP_New.jpg`,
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
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Portfolio Paul Claus",
        description: description,
        inLanguage: "fr-FR",
        publisher: { "@id": `${SITE_URL}/#paul-claus` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: title,
        description: description,
        inLanguage: "fr-FR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#paul-claus` },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
