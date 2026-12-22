import localFont from "next/font/local";
import "@fontsource-variable/outfit/index.css";
import "@fontsource-variable/pixelify-sans/index.css";
import "./globals.css";
import "./examples.css";
import "./finishes.css";
import "./strasbourg.css";
import StructuredData from "./components/StructuredData";
import { title, description, siteUrl } from "./data";

const quais = localFont({ src: "./Quais.otf", variable: "--quais", display: "swap" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Portfolio Paul Claus",
  authors: [{ name: "Paul Claus", url: siteUrl }],

  openGraph: { title, description, url: "/", type: "website", locale: "fr_FR" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport = { themeColor: "#001d29" };

// The evening walk is the default. Daylight is a persistent manual choice.
const readPreferences = `
if (location.pathname.startsWith('/en/') || location.pathname === '/en') document.documentElement.lang = 'en';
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
  const file = light ? (mobile ? 'jour-mobile' : 'jour') : (mobile ? 'mobile' : 'hero');
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.fetchPriority = 'high';
  link.href = '/strasbourg/' + file + (matchMedia('(max-width: 500px)').matches ? '-sm' : '') + '.webp';
  document.head.appendChild(link);
}`;

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={quais.variable} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: readPreferences }} />
        <StructuredData />
      </head>
      <body>{children}</body>
    </html>
  );
}
