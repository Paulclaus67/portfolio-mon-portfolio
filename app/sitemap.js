import { siteUrl, projects } from "./data";
import { alternatesFor } from "./content";

export default function sitemap() {
  return [null, ...projects.map(project => project.key)].flatMap(key => {
    const languages = Object.fromEntries(
      Object.entries(alternatesFor(key)).map(([lang, path]) => [lang, siteUrl + path])
    );
    return [languages.fr, languages.en].map(url => ({ url, alternates: { languages } }));
  });
}
