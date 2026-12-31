import Link from "next/link";
import Document from "./Document";
import { siteUrl } from "./data";

export const metadata = { metadataBase: new URL(siteUrl), title: "Page introuvable · Paul Claus", robots: { index: false } };

export default function NotFound() {
  return (
    <Document>
      <main className="lost wrap">
        <div>
          <p className="pixel-label">Erreur 404</p>
          <h1 className="display">Mauvais quai</h1>
          <p>Cette page est introuvable. On repasse par le pont ?</p>
          <Link className="line-link" href="/">Retour à Strasbourg</Link>
        </div>
        <div className="quay"><div className="quay-scene" /></div>
      </main>
    </Document>
  );
}
