"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import CopyAction from "../CopyAction";
import { Bicycle } from "../PixelArt";
import { ArrowUp, Mail, Pause, Play } from "lucide-react";
import { email, linkedin, github } from "../../data";
import { CvLink, LinkLine } from "../Links";

const ContactForm = dynamic(() => import("../ContactForm"), { ssr: false });

function toggleMotion() {
  const root = document.documentElement;
  root.dataset.still = String(root.dataset.still !== "true");
  try { localStorage.setItem("still", root.dataset.still); } catch {}
}

export default function ContactSection({ en, contactEnabled }) {
  const [dialog, setDialog] = useState(null);
  return (
    <footer id="contact">
      <div className="dawn" aria-hidden="true" data-light="sunrise">
        <div className="sky-frame">
          <div className="sky"><span className="clouds" /><span className="sun" /></div>
          <div className="afterglow" />
          <svg className="sun-path" viewBox="0 0 64 72" preserveAspectRatio="none" shapeRendering="crispEdges">
            <path fill="#ffc36d" d="M25 0h14v1H25zm-2 3h12v1H23zm8 2h10v1H31zM21 7h15v1H21zm6 3h17v1H27zm-9 4h15v1H18zm17-1h5v1h-5zM24 17h23v1H24zm2 3h13v2H26zm-6 5h12v1H20zm14-1h15v1H34zM23 30h18v2H23zm-9 4h11v1H14zm14 3h17v2H28zm-8 7h12v2H20zm16-2h15v1H36zM10 50h20v2H10zm22 3h11v1H32zm-7 6h21v2H25zM6 64h21v1H6zm28 4h24v2H34z"/>
            <path fill="#fff3ba" d="M28 0h7v1h-7zm-1 3h6v1h-6zm3 4h6v1h-6zm-1 3h9v1h-9zm-2 7h12v1H27zm3 4h6v1h-6zm-1 9h7v1h-7zm6 7h7v1h-7z"/>
          </svg>
        </div>
        <div className="ripples" />
        <Bicycle />
      </div>
      <h2 className="display">Contact</h2>
      <a className="line-link email" href={"mailto:" + email} aria-haspopup="dialog"
        onFocus={() => import("../ContactForm")}
        onPointerEnter={() => import("../ContactForm")}
        aria-label={email + (en ? " · Contact form" : " · Formulaire de contact")}
        onClick={event => {
          if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
          event.preventDefault();
          setDialog(true);
        }}>
        {email}<Mail aria-hidden="true" />
      </a>
      {dialog !== null && <ContactForm en={en} open={dialog} enabled={contactEnabled} onClose={() => setDialog(false)} />}
      <div className="social">
        <CopyAction en={en} value={email} />
        <LinkLine href={linkedin}>LinkedIn</LinkLine>
        <LinkLine href={github}>GitHub</LinkLine>
        <CvLink en={en} />
      </div>
      <div className="credits">
        <span>© {new Date().getFullYear()} Paul Claus</span>
        <button className="motion-switch" onClick={toggleMotion}>
          <span className="stop"><Pause /> {en ? "Pause animations" : "Suspendre les animations"}</span>
          <span className="play"><Play /> {en ? "Play animations" : "Réactiver les animations"}</span>
        </button>
        <a href="#introduction">{en ? "Back to top" : "Retour en haut"} <ArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
