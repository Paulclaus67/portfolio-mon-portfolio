"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import LanguageLink from "./LanguageLink";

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
    }, { rootMargin: "400px 0px" });
    document.querySelectorAll(".quay, .workshop, #contact, .covered-bridges").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const mobile = matchMedia("(max-width: 760px)");
    let last = scrollY;
    function scroll() {
      if (scrollY > 130 && Math.abs(scrollY - last) < 12) return;
      header.current.classList.toggle("return-nav", scrollY > 130 && scrollY < last);
      last = scrollY;
    }
    function sync() {
      last = scrollY;
      if (mobile.matches) window.addEventListener("scroll", scroll, { passive: true });
      else {
        window.removeEventListener("scroll", scroll);
        header.current.classList.remove("return-nav");
      }
    }
    sync();
    mobile.addEventListener("change", sync);
    return () => {
      mobile.removeEventListener("change", sync);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <header ref={header} className="masthead">
      <a className="brand" href="#introduction" aria-label="Paul Claus">
        <svg viewBox="0 0 32 26" shapeRendering="crispEdges" aria-hidden="true">
          <path fill="var(--gold)" d="M21 0h1v3h1v3h1v2h1v2h-7V8h1V6h1V3h1zM26 7h1v1h1v2h-2zM6 3h1v2h2v1H7v2H6V6H4V5h2z" />
          <path fill="currentColor" fillRule="evenodd" d="M1 10h11v2h2v7h-2v2H5v4H1zm4 3v5h5v-5zM19 10h10v2h2v3h-4v-2h-6v9h6v-2h4v3h-2v2H19v-2h-2V12h2z" />
        </svg>
      </a>
      <nav aria-label={en ? "Main navigation" : "Navigation principale"}>
        <a href="#experience">{en ? "Experience" : "Parcours"}</a>
        <a href="#projets">{en ? "Projects" : "Projets"}</a>
        <a href="#contact">Contact</a>
        <LanguageLink en={en} href={en ? "/" : "/en"} />
      </nav>
      <button className="icon-btn theme-switch" onClick={toggleTheme}>
        <span className="to-day"><Sun /><span className="sr-only">{en ? "Day mode" : "Passer en mode jour"}</span></span>
        <span className="to-night"><Moon /><span className="sr-only">{en ? "Night mode" : "Passer en mode nuit"}</span></span>
      </button>
    </header>
  );
}
