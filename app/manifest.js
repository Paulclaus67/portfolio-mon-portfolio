import { description } from "./data";

export default function manifest() {
  return {
    name: "Portfolio Paul Claus",
    short_name: "Paul Claus",
    description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#001d29",
    theme_color: "#001d29",
    lang: "fr",
    icons: [{ src: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
  };
}
