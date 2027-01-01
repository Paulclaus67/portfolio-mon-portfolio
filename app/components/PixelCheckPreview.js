import Image from "next/image";
import { ZoomIn } from "lucide-react";

export default function PixelCheckPreview({ en, report = false }) {
  const shot = report ? {
    src: "/captures/pixelcheck-rapport.png", width: 1366, height: 702,
    alt: en ? "PixelCheck test report showing the Installation heading after the agent clicked Docs on playwright.dev." : "Rapport PixelCheck sur playwright.dev. Après le clic sur Docs, le titre Installation est visible.",
  } : {
    src: "/captures/pixelcheck.png", width: 1280, height: 800,
    alt: en ? "PixelCheck home page showing the task form and the invisible layer blocking the cart button in the TEMPO demo." : "Accueil de PixelCheck avec le formulaire de mission et la couche qui bloque l’ajout au panier dans la démo TEMPO.",
  };
  return (
    <figure>
      <a className="site-shot pixel-shot" href={shot.src} target="_blank" rel="noreferrer">
        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 900px) 90vw, 48vw" />
        <span className="note">
          {report ? (en ? "Local run · Qwen3-VL" : "Test local · Qwen3-VL") : (en ? "Live site · TEMPO demo" : "Accueil · Démo TEMPO")}
          <span>{en ? "Full size" : "Agrandir"} <ZoomIn size={16} aria-hidden="true" /></span>
        </span>
      </a>
    </figure>
  );
}
