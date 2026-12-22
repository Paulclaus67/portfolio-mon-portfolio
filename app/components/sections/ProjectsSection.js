"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, ZoomIn } from "lucide-react";
import { projects } from "../../data";
import { LinkLine } from "../Links";
import Modal from "../Modal";
import IncidentDemo, { TicketPreview, useTicket } from "../IncidentDemo";
import WorkoutExample from "../WorkoutExample";

function SitePreview({ capture }) {
  return (
    <figure>
      <a className="site-shot" href={capture.src} target="_blank" rel="noreferrer">
        <div className="gite">
          <div>maison-de-servance.fr</div>
          <Image unoptimized {...capture} alt={capture.alt} />
        </div>
        <span className="note">Capture originale · Accueil<span>Agrandir <ZoomIn size={16} aria-hidden="true" /></span></span>
      </a>
    </figure>
  );
}

export default function ProjectsSection() {
  const [active, setActive] = useState(null);
  const ticket = useTicket();

  return (
    <section id="projets" aria-labelledby="projects-heading">
      <div className="workshop">
        <div className="wrap">
          <h2 id="projects-heading" className="display">Projets choisis</h2>
          <div className="project-shortcuts">
            {projects.map(({ key, name }) => (
              <a key={key} href={"#" + key}>{key === "servance" ? "Le gîte" : name}<ArrowDown aria-hidden="true" /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap showcase">
        {projects.map(project => {
          const { key, name, type, summary, stack, capture, url, link, detail } = project;
          const open = () => setActive(project);
          return (
            <article key={key} id={key} aria-labelledby={key + "-title"}>
              <div className="copy">
                <span className="tag">{type}</span>
                <h3 id={key + "-title"}>{name}</h3>
                <p>{summary}</p>
                {key === "incidentflow" && <p>J’ai isolé les règles de priorité de l’interface pour pouvoir les tester à chaque modification.</p>}
                {key === "servance" && <p>{detail}</p>}
                <p className="tech">{stack}</p>
                {key !== "servance" && (
                  <button className="line-link" aria-haspopup="dialog" onClick={open}>
                    {key === "incidentflow" ? "Voir les choix techniques" : "Explorer une séance"}
                    <ArrowRight aria-hidden="true" />
                  </button>
                )}
                {url && <LinkLine href={url}>{link}</LinkLine>}
              </div>
              {key === "incidentflow" && <TicketPreview ticket={ticket} />}
              {key === "fitforge" && <WorkoutExample preview onOpen={open} />}
              {key === "servance" && <SitePreview capture={capture} />}
            </article>
          );
        })}
      </div>
      {active && (
        <Modal title={active.name} className="project-modal" onClose={() => setActive(null)}>
          {active.key === "incidentflow" ? <IncidentDemo ticket={ticket} detail={active.detail} /> : (
            <div className="case case-fitforge">
              <figure className="phone-preview">
                <div className="phone-frame"><Image unoptimized {...active.capture} alt={active.capture.alt} /></div>
                <figcaption>Accueil mobile</figcaption>
              </figure>
              <WorkoutExample />
              <p>{active.detail}</p>
              <LinkLine href={active.url}>Voir le code sur GitHub</LinkLine>
            </div>
          )}
        </Modal>
      )}
    </section>
  );
}
