"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Modal from "./Modal";

const screens = [
  ["accueil", "Planning", "Schedule"],
  ["seance", "Séance", "Workout"],
  ["progression", "Progression", "Progress"],
];

function Screen({ index, en }) {
  const screen = screens[index];
  return (
    <span className={"fit-screen screen-" + screen[0]}>
      <Image unoptimized src={"/captures/fitforge-" + screen[0] + ".webp"}
        width={1000} height={index === 2 ? 3440 : 1980} alt={screen[en ? 2 : 1] + " · FitForge"} />
    </span>
  );
}

export default function FitGallery({ en = false }) {
  const rail = useRef(null);
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(null);
  function choose(i) {
    setSelected(i);
    const el = rail.current;
    el.scrollTo({ left: i * (el.scrollWidth - el.clientWidth) / (screens.length - 1) });
  }
  return (
    <figure className="fit-gallery">
      <div className="fit-rail" ref={rail} onScroll={event => {
        const {scrollLeft, scrollWidth, clientWidth} = event.currentTarget;
        if (scrollWidth > clientWidth) setSelected(Math.max(0, Math.min(2, Math.round(2 * scrollLeft / (scrollWidth - clientWidth)))));
      }}>
        {screens.map(([slug, fr, english], i) => (
          <button key={slug} onClick={() => setZoom(i)} aria-haspopup="dialog"
            aria-label={(en ? "Enlarge " + english : "Agrandir · " + fr)}>
            <Screen index={i} en={en} />
          </button>
        ))}
      </div>
      <div className="fit-tabs">{screens.map(([slug, fr, english], i) =>
        <button key={slug} aria-pressed={selected === i} onClick={() => choose(i)}>{en ? english : fr}</button>)}</div>
      <figcaption className="note">
        {en ? "FitForge screens · Sample data" : "Captures de FitForge · Données fictives"}
        <a href="/captures/fitforge.jpg" target="_blank" rel="noreferrer">{en ? "Original" : "Capture initiale"} ↗</a>
      </figcaption>
      {zoom !== null && <Modal title={screens[zoom][en ? 2 : 1]} en={en} className="screen-dialog" onClose={() => setZoom(null)}>
        <Screen index={zoom} en={en} />
      </Modal>}
    </figure>
  );
}
