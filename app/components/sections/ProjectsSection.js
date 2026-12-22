"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import { projects } from "../../data";
import { LinkLine } from "../Links";
import Modal from "../Modal";
import IncidentDemo from "../IncidentDemo";
import WorkoutExample from "../WorkoutExample";

function ProjectDesk({ project, onOpen }) {
  const { key, name, capture } = project;
  return (
    <button className="desk" onClick={onOpen} aria-label={"Découvrir " + name} aria-haspopup="dialog">
      <span className="desk-scene" key={key} aria-hidden="true">
        <Image unoptimized src={"/strasbourg/" + key + ".webp"} alt="" width={1100} height={688} />
        {capture ? (
          <Image
            className={"desk-screen screen-" + key}
            src={capture.src} alt="" width={capture.width} height={capture.height}
            unoptimized={key === "fitforge"}
            sizes={key === "servance" ? "(max-width: 760px) 32vw, (max-width: 1640px) 19vw, 294px" : undefined}
          />
        ) : <span className="desk-title">{name}</span>}
      </span>
    </button>
  );
}

function ProjectDetails({ project }) {
  const { key, capture, detail, url, link } = project;
  if (key === "atelier") return <IncidentDemo detail={detail} />;

  const screenshot = (
    <Image unoptimized src={capture.src} alt={capture.alt} width={capture.width} height={capture.height} />
  );
  return (
    <div className={"case case-" + key}>
      {key === "fitforge" ? (
        <>
          <figure className="phone-preview">
            <div className="phone-frame">{screenshot}</div>
            <figcaption>Accueil mobile</figcaption>
          </figure>
          <WorkoutExample />
        </>
      ) : (
        <a className="site-preview" href={capture.src} target="_blank" rel="noreferrer">
          {screenshot}
          <span>
            Page d’accueil
            <span>Agrandir<ZoomIn size={17} aria-hidden="true" /></span>
          </span>
        </a>
      )}
      <p>{detail}</p>
      <LinkLine href={url}>{link}</LinkLine>
    </div>
  );
}

export default function ProjectsSection() {
  const [index, setIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const feature = useRef(null);
  const project = projects[index];

  function select(next) {
    setIndex(next);
    feature.current.focus({ preventScroll: true });
    feature.current.scrollIntoView({ block: "nearest" });
  }

  return (
    <section id="projets" className="wrap projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="display">Projets choisis</h2>
      <article ref={feature} tabIndex={-1} aria-labelledby="project-title" className="feature">
        <ProjectDesk project={project} onOpen={() => setShowDetails(true)} />
        <div className="project-copy" aria-live="polite">
          <p className="pixel-label">0{index + 1} / {project.type}</p>
          <h3 id="project-title">{project.name}</h3>
          <p>{project.summary}</p>
          <p className="stack">{project.stack}</p>
          <button className="line-link" aria-haspopup="dialog" onClick={() => setShowDetails(true)}>
            {project.action || "Découvrir le projet"} <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </article>
      <div className="project-index">
        {projects.map(({ key, name, short }, i) => i !== index && (
          <button key={key} onClick={() => select(i)}>
            <span className="date">0{i + 1}</span><strong>{name}</strong>
            <span className="short">{short}</span><ArrowUpRight aria-hidden="true" />
          </button>
        ))}
      </div>
      {showDetails && (
        <Modal title={project.name} className={"project-modal modal-" + project.key} onClose={() => setShowDetails(false)}>
          <ProjectDetails project={project} />
        </Modal>
      )}
    </section>
  );
}
