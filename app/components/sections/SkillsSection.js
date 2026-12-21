"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { skills, projects } from "../../data";
import { LinkLine } from "../Links";
import Modal from "../Modal";
import IncidentDemo from "../IncidentDemo";

const incident = projects.find(project => project.key === "atelier");

export default function SkillsSection() {
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <section id="competences" className="wrap skills" aria-labelledby="skills-heading">
      <h2 className="display" id="skills-heading">Compétences</h2>
      <div className="skill-columns">
        {skills.map(({ title, lines, href, label, demo }) => (
          <div key={title}>
            <h3 className="pixel-label">{title}</h3>
            {lines.map(line => <p key={line}>{line}</p>)}
            {demo ? (
              <button className="line-link" aria-haspopup="dialog" onClick={() => setDemoOpen(true)}>
                {label}<ArrowUpRight aria-hidden="true" />
              </button>
            ) : href.startsWith("#") ? (
              <a className="line-link" href={href}>{label}<ArrowUp aria-hidden="true" /></a>
            ) : <LinkLine href={href}>{label}</LinkLine>}
          </div>
        ))}
      </div>
      {demoOpen && (
        <Modal title={incident.name} onClose={() => setDemoOpen(false)}>
          <IncidentDemo detail={incident.detail} />
        </Modal>
      )}
    </section>
  );
}
