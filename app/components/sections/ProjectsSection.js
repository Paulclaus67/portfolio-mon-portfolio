"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { projectList, casePath } from "../../content";
import { LinkLine } from "../Links";
import Modal from "../Modal";
import IncidentDemo, { TicketPreview, useTicket } from "../IncidentDemo";
import FitGallery from "../FitGallery";
import { DeskCat } from "../PixelArt";
import PixelCheckPreview from "../PixelCheckPreview";
import SitePreview from "../SitePreview";

export default function ProjectsSection({ en }) {
  const projects = projectList(en);
  const [active, setActive] = useState(null);
  const ticket = useTicket(en);

  return (
    <section id="projets" aria-labelledby="projects-heading">
      <div className="workshop">
        <div className="desk-art" data-light="lamps" aria-hidden="true">
          <div className="desktop-scene">
            <span className="monitor"><i /></span>
            <DeskCat />
            <span className="steam" />
          </div>
        </div>
        <div className="wrap">
          <h2 id="projects-heading" className="display">{en ? "Selected work" : "Projets choisis"}</h2>
          <div className="project-shortcuts">
            {projects.map(({ key, name }) => (
              <a key={key} className={"jump-" + key} href={"#" + key}>{key === "servance" ? (en ? "Servance" : "Le gîte") : name}<ArrowDown aria-hidden="true" /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap showcase">
        {projects.map(project => {
          const { key, name, type, summary, stack, capture, url, link, detail } = project;
          return (
            <article key={key} id={key} aria-labelledby={key + "-title"}>
              <div className="copy">
                <span className="tag">{type}</span>
                <h3 id={key + "-title"}>{name}</h3>
                <p>{summary}</p>
                {key === "incidentflow" && <p>{en ? "I built a C# API to assign incidents and track deadlines. Try resolving the logistics team’s ticket." : "J’ai construit une API en C# pour attribuer les tickets et suivre leurs échéances. Essaie de résoudre celui de la logistique."}</p>}
                {(key === "servance" || key === "pixelcheck") && <p>{detail}</p>}
                <p className="tech">{stack}</p>
                {key === "incidentflow" && (
                  <button className="line-link" aria-haspopup="dialog" onClick={() => setActive(project)}>
                    {en ? "Try the demo" : "Tester la démo"} <ArrowRight aria-hidden="true" />
                  </button>
                )}
                <a className="line-link" href={casePath(key, en)}>
                  {key === "incidentflow" ? "Architecture" : (en ? "View project" : "Voir le projet")}
                  <ArrowRight aria-hidden="true" />
                </a>
                {url && <LinkLine href={url}>{link}</LinkLine>}
              </div>
              {key === "pixelcheck" && <PixelCheckPreview en={en} />}
              {key === "incidentflow" && <TicketPreview ticket={ticket} />}
              {key === "fitforge" && <FitGallery en={en} />}
              {key === "servance" && <SitePreview en={en} capture={capture} />}
            </article>
          );
        })}
      </div>
      <div className="covered-bridges" data-light="blue-hour" aria-hidden="true">
        <div className="riverside">
          <div className="horizon" />
          <div className="towers" />
        </div>
      </div>
      {active && (
        <Modal title={active.name} en={en} className="project-modal" onClose={() => setActive(null)}>
          <IncidentDemo ticket={ticket} />
          <a className="line-link" href={casePath(active.key, en)}>{en ? "Explore architecture" : "Voir l’architecture"} <ArrowRight /></a>
        </Modal>
      )}
    </section>
  );
}
