"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { experiences } from "../../data";
import { CvLink } from "../Links";
import MissionExample from "../MissionExample";

const Terminal = dynamic(() => import("../EasterEggTerminal"), { ssr: false });

export default function ExperienceSection() {
  const count = useRef(0);
  const [secret, setSecret] = useState(false);

  function touchPortrait() {
    count.current += 1;
    if (count.current === 5) {
      count.current = 0;
      setSecret(true);
    }
  }

  return (
    <section className="journey wrap" id="experience" aria-labelledby="career-heading">
      <div className="career">
        <h2 className="display" id="career-heading">Parcours</h2>
        <div className="profile">
          <button data-konami-anchor="profile" onClick={touchPortrait} aria-label="Portrait de Paul Claus, cinq clics pour un secret">
            <Image src="/Paul_PDP_New.jpg" width="124" height="144" alt="Paul Claus" draggable="false" />
          </button>
          <div>
            <p>À Strasbourg, j’ai travaillé avec les équipes qui gèrent le catalogue de matériel. Chez Thales, j’ai revu avec les ingénieurs réseau leur outil de configuration.</p>
            <CvLink download>Télécharger le CV</CvLink>
          </div>
        </div>
        {experiences.map(({ id, company, date, detail }, index) => (
          <details key={company} name="job" open={index === 0}>
            <summary>
              <span className="date">{date}</span>
              <span className="job"><strong>{company}</strong></span>
              <span className="disclosure" aria-hidden="true" />
            </summary>
            <div className="mission" id={id}>
              <p>{detail}</p>
              {id && <MissionExample id={id} />}
            </div>
          </details>
        ))}

      </div>
      <div className="quay">
        <Image src="/strasbourg/quai.webp" unoptimized width="1100" height="1100" alt="Un vélo et un chat sur le quai, sous un réverbère de Strasbourg." />
        <button className="cat" onClick={() => setSecret(true)} aria-label="Découvrir le secret du chat" />
      </div>
      {secret && <Terminal onClose={() => setSecret(false)} />}
    </section>
  );
}
