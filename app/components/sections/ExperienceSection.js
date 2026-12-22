"use client";

import { englishJobs } from "../../content";

import Image from "next/image";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { experiences } from "../../data";
import { CvLink } from "../Links";
import MissionExample from "../MissionExample";

const Terminal = dynamic(() => import("../EasterEggTerminal"), { ssr: false });

export default function ExperienceSection({ en }) {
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
        <h2 className="display" id="career-heading">{en ? "Experience" : "Parcours"}</h2>
        <div className="profile">
          <button data-konami-anchor="profile" onClick={touchPortrait} aria-label={en ? "Paul Claus. Tap five times for a secret" : "Portrait de Paul Claus, cinq clics pour un secret"}>
            <Image src="/Paul_PDP_New.jpg" fill sizes="124px" alt="Paul Claus" draggable="false" />
          </button>
          <div>
            <p>{en ? "I like watching someone use a tool I’ve built. A pause before a click often tells me more than a meeting." : "J’aime regarder quelqu’un utiliser un outil que j’ai développé. Une seconde d’hésitation avant un clic, ça m’en dit souvent plus qu’une réunion."}</p>
            <CvLink download>{en ? "Download CV (FR)" : "Télécharger le CV"}</CvLink>
          </div>
        </div>
        {(en ? englishJobs : experiences).map(({ id, company, date, detail }, index) => (
          <details key={company} name="job" open={index === 0}>
            <summary>
              <span className="date">{date}</span>
              <span className="job"><strong>{company}</strong></span>
              <span className="disclosure" aria-hidden="true" />
            </summary>
            <div className="mission" id={id}>
              <p>{detail}</p>
              {id && <MissionExample id={id} en={en} />}
            </div>
          </details>
        ))}
        <p className="aside-note">{en ? "If Strasbourg were a video game, I’d take the long way home just to see the lights come on along the river. There’s a secret on the quay, too." : "Si Strasbourg était un jeu vidéo, je prendrais le chemin le plus long pour voir les fenêtres s’allumer le long de l’Ill. J’ai d’ailleurs caché un secret sur le quai."}</p>
      </div>
      <div className="quay">
        <div className="quay-scene" data-light="lamps" role="img" aria-label={en ? "A bicycle and a cat under a street lamp in Strasbourg." : "Un vélo et un chat sur le quai, sous un réverbère de Strasbourg."} />
        <button className="cat" onClick={() => setSecret(true)} aria-label={en ? "Discover the cat’s secret" : "Découvrir le secret du chat"} />
      </div>
      {secret && <Terminal en={en} onClose={() => setSecret(false)} />}
    </section>
  );
}
