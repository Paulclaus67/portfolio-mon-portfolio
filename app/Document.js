import localFont from "next/font/local";
import "./globals.css";
import "./examples.css";
import "./finishes.css";
import "./strasbourg.css";
import { title, description, siteUrl } from "./data";

const quais = localFont({ src: "./Quais.otf", variable: "--quais", display: "swap" });
const outfit = localFont({
  src: "../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2",
  variable: "--outfit", weight: "100 900", display: "swap",
});
const pixelify = localFont({
  src: "../node_modules/@fontsource-variable/pixelify-sans/files/pixelify-sans-latin-wght-normal.woff2",
  variable: "--pixel", weight: "400 700", display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Portfolio Paul Claus",
  authors: [{ name: "Paul Claus", url: siteUrl }],

  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport = { themeColor: "#001d29" };

// The evening walk is the default. Daylight is a persistent manual choice.
const readPreferences = `
try {
  const root = document.documentElement;
  if (localStorage.getItem('theme') === 'light') root.dataset.theme = 'light';
  if (localStorage.getItem('still') === 'true') root.dataset.still = 'true';
} catch {}
if (location.pathname === '/' || location.pathname === '/en') {
  if ('IntersectionObserver' in window) {
    document.documentElement.dataset.lazy = 'true';
  }
  const mobile = matchMedia('(max-width: 500px), (orientation: portrait)').matches;
  const light = document.documentElement.dataset.theme === 'light';
  if (!light) {
    const sky = document.createElement('link');
    sky.rel = 'preload';
    sky.as = 'image';
    sky.crossOrigin = 'anonymous';
    sky.href = '/strasbourg/ciel-soir' + (mobile ? '-mobile' : '') + '.svg';
    document.head.appendChild(sky);
  }
  const file = light ? (mobile ? 'jour-mobile' : 'jour') : (mobile ? 'mobile' : 'hero');
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.fetchPriority = 'high';
  const avif = CSS.supports('background-image', 'image-set(url("a.avif") type("image/avif"))');
  link.type = avif ? 'image/avif' : 'image/webp';
  link.href = '/strasbourg/' + file + (matchMedia('(max-width: 500px)').matches ? '-sm' : '') + (avif ? '.avif' : '.webp');
  document.head.appendChild(link);
}`;

export default function Document({ children, lang = "fr" }) {
  return (
    <html lang={lang} className={[quais.variable, outfit.variable, pixelify.variable].join(" ")} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: readPreferences }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
