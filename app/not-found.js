import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost wrap">
      <div>
        <p className="pixel-label">Erreur 404</p>
        <h1 className="display">Mauvais quai</h1>
        <p>Cette page est introuvable. On repasse par le pont ?</p>
        <Link className="line-link" href="/">Retour à Strasbourg</Link>
      </div>
      <div className="quay"><div className="quay-scene" /></div>
    </main>
  );
}
