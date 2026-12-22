"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  const change = () => { root.dataset.theme = theme; };
  if (document.startViewTransition && root.dataset.still !== "true" && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    document.startViewTransition(change);
  } else change();
  try { localStorage.setItem("theme", theme); } catch {}
}

export default function MainNav({ en }) {
  const header = useRef(null);
  useEffect(() => {
    if (!document.documentElement.dataset.lazy) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.setAttribute("data-loaded", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "650px 0px" });
    document.querySelectorAll(".quay, .workshop, #contact").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let last = scrollY;
    function scroll() {
      if (scrollY > 130 && Math.abs(scrollY - last) < 12) return;
      header.current.classList.toggle("return-nav", scrollY > 130 && scrollY < last);
      last = scrollY;
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header ref={header} className="masthead">
      <a className="brand" href="#introduction" aria-label="Paul Claus">
        <svg viewBox="0 0 52 24" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <path d="M0 10h52v2H0zm0 3h52v4h-3v-1h-3v1h-2v2h-1v3h-3v-3h-1v-1h-2v-1h-2v1h-2v1h-1v3h-3v-3h-1v-2h-4v2h-1v3h-3v-3h-1v-1h-2v-1h-2v1h-2v1h-1v3H9v-3H8v-2H6v-1H3v1H0z"/>
          {[3, 25, 47].map(x => <path key={x} transform={"translate(" + x + " 0)"} d="M0 0h2v2h1v4H2v4H0V6h-1V2h1zM0 11h2v3H0z"/>)}
        </svg>
      </a>
      <nav aria-label={en ? "Main navigation" : "Navigation principale"}>
        <a href="#experience">{en ? "Experience" : "Parcours"}</a>
        <a href="#projets">{en ? "Projects" : "Projets"}</a>
        <a href="#contact">Contact</a>
        <a href={en ? "/" : "/en"} hrefLang={en ? "fr" : "en"} aria-label={en ? "FR · Français" : "EN · English"}>{en ? "FR" : "EN"}</a>
      </nav>
      <button className="icon-btn theme-switch" onClick={toggleTheme}>
        <span className="to-day"><Sun /><span className="sr-only">{en ? "Day mode" : "Passer en mode jour"}</span></span>
        <span className="to-night"><Moon /><span className="sr-only">{en ? "Night mode" : "Passer en mode nuit"}</span></span>
      </button>
    </header>
  );
}
