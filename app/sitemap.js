import { siteUrl, projects } from "./data";
import { casePath } from "./content";

export default function sitemap() {
  return [false, true].flatMap(en => [
    { url: siteUrl + (en ? "/en" : "/"), priority: 1 },
    ...projects.map(({ key }) => ({ url: siteUrl + casePath(key, en), priority: 0.8 })),
  ]);
}
