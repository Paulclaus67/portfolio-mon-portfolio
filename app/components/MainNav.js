"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun } from "lucide-react";
import Modal from "./Modal";
import { CvLink } from "./Links";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch {}
}

function Navigation({ close }) {
  return (
    <nav aria-label="Navigation principale">
      <a href="#experience" onClick={close}>Parcours</a>
      <a href="#projets" onClick={close}>Projets</a>
      {close && <a href="#competences" onClick={close}>Compétences</a>}
      <a href="#contact" onClick={close}>Contact <ArrowUpRight aria-hidden="true" /></a>
      {close && <CvLink />}
    </nav>
  );
}

export default function MainNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="masthead">
      <a className="brand" href="#introduction">
        <svg viewBox="0 0 52 24" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <path d="M0 10h52v2H0zm0 3h52v4h-3v-1h-3v1h-2v2h-1v3h-3v-3h-1v-1h-2v-1h-2v1h-2v1h-1v3h-3v-3h-1v-2h-4v2h-1v3h-3v-3h-1v-1h-2v-1h-2v1h-2v1h-1v3H9v-3H8v-2H6v-1H3v1H0z"/>
          {[3, 25, 47].map(x => <path key={x} transform={"translate(" + x + " 0)"} d="M0 0h2v2h1v4H2v4H0V6h-1V2h1zM0 11h2v3H0z"/>)}
        </svg>
        Paul Claus
      </a>
      <Navigation />
      <button className="icon-btn theme-switch" onClick={toggleTheme}>
        <span className="to-day"><Sun /><span className="sr-only">Passer en mode jour</span></span>
        <span className="to-night"><Moon /><span className="sr-only">Passer en mode nuit</span></span>
      </button>
      <button className="icon-btn menu-switch" aria-label="Ouvrir le menu" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Menu />
      </button>
      {open && <Modal title="Menu" className="mobile-menu" onClose={() => setOpen(false)}>
        <Navigation close={() => setOpen(false)} />
      </Modal>}
    </header>
  );
}
