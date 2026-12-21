"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../data";
import { LinkLine } from "../Links";
import Modal from "../Modal";
import IncidentDemo from "../IncidentDemo";

export default function ProjectsSection() {
  const [index, setIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const feature = useRef(null);
  const project = projects[index];
  const demo = project.key === "atelier";

  function select(next) {
    setIndex(next);
    feature.current.focus({ preventScroll: true });
    feature.current.scrollIntoView({ block: "nearest" });
  }

  return (
    <section id="projets" className="wrap projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="display">Projets choisis</h2>
      <article ref={feature} tabIndex={-1} aria-labelledby="project-title" className="feature">
        <button className="desk" onClick={() => setShowDetails(true)} aria-label={"Découvrir " + project.name} aria-haspopup="dialog">
          <Image unoptimized key={project.key} src={"/strasbourg/" + project.key + ".webp"} alt="" width="1100" height="688" />
          {demo && <span aria-hidden="true">IncidentFlow</span>}
        </button>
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
      {showDetails && <Modal title={project.name} onClose={() => setShowDetails(false)}>
        {demo ? <IncidentDemo detail={project.detail} /> : (
          <div className="case">
            <p className="pixel-label">{project.type}</p>
            <p>{project.summary}</p>
            <p>{project.detail}</p>
            {project.url && <LinkLine href={project.url}>{project.link}</LinkLine>}
          </div>
        )}
      </Modal>}
    </section>
  );
}
