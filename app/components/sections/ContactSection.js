"use client";

import { ArrowUp, Pause, Play } from "lucide-react";
import { email, linkedin, github } from "../../data";
import { CvLink, LinkLine } from "../Links";

function toggleMotion() {
  const root = document.documentElement;
  root.dataset.still = String(root.dataset.still !== "true");
  try { localStorage.setItem("still", root.dataset.still); } catch {}
}

export default function ContactSection() {
  return (
    <footer id="contact">
      <div className="dawn" aria-hidden="true"><div className="ripples" /></div>
      <h2 className="display">Contact</h2>
      <LinkLine className="email" href={"mailto:" + email}>{email}</LinkLine>
      <div className="social">
        <LinkLine href={linkedin}>LinkedIn</LinkLine>
        <LinkLine href={github}>GitHub</LinkLine>
        <CvLink />
      </div>
      <div className="credits">
        <span>© {new Date().getFullYear()} Paul Claus</span>
        <button className="motion-switch" onClick={toggleMotion}>
          <span className="stop"><Pause /> Suspendre les animations</span>
          <span className="play"><Play /> Réactiver les animations</span>
        </button>
        <a href="#introduction">Retour en haut <ArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
