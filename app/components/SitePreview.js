import Image from "next/image";
import { ZoomIn } from "lucide-react";

export default function SitePreview({ capture, en }) {
  return (
    <figure>
      <a className="site-shot" href={capture.src} target="_blank" rel="noreferrer">
        <div className="gite">
          <div>maison-de-servance.fr</div>
          <span className="site-heading"><Image {...capture} sizes="(max-width: 900px) 88vw, 48vw"
            alt={en ? "Maison de Servance home page, with a link to rates and availability." : capture.alt} /></span>
          <Image src="/captures/servance-jardin.jpg" width={1536} height={556}
            sizes="(max-width: 900px) 88vw, 48vw" alt={en ? "The house from the garden" : "La maison vue du jardin, entre les arbres"} />
        </div>
        <span className="note">{en ? "Home page" : "Page d’accueil"}<span>{en ? "Original screenshot" : "Capture originale"} <ZoomIn size={16} aria-hidden="true" /></span></span>
      </a>
    </figure>
  );
}
