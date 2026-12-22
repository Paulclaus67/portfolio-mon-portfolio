import localFont from "next/font/local";
import "@fontsource-variable/outfit/index.css";
import "@fontsource-variable/pixelify-sans/index.css";
import "./globals.css";
import "./examples.css";
import StructuredData from "./components/StructuredData";
import { title, description, siteUrl } from "./data";

const quais = localFont({ src: "./Quais.otf", variable: "--quais", display: "swap" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Portfolio Paul Claus",
  authors: [{ name: "Paul Claus", url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", locale: "fr_FR" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport = { themeColor: "#001d29" };

// Night is the opening scene. Only a deliberate choice switches to daytime.
const readPreferences = `try {
  const root = document.documentElement;
  if (localStorage.getItem('theme') === 'light') root.dataset.theme = 'light';
  if (localStorage.getItem('still') === 'true') root.dataset.still = 'true';
} catch {}`;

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
