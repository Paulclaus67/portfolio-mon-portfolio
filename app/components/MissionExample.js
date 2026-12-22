"use client";

import { useState } from "react";

// Illustrative values only. No internal names or real network settings.
const interfaces = [
  { name: "Port 01", network: "Bureau", speed: "1 Gbit/s" },
  { name: "Port 02", network: "Atelier", speed: "100 Mbit/s" },
];

function NetworkExample() {
  const [selected, setSelected] = useState(0);
  const current = interfaces[selected];

  return (
    <figure className="example">
      <figcaption>Configuration réseau · Exemple fictif</figcaption>
      <div className="ports" role="group" aria-label="Choisir le port à examiner">
        {interfaces.map(({ name }, index) => (
          <button key={name} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <span className="socket" aria-hidden="true" />{name}
          </button>
        ))}
      </div>
      <dl className="port-readout" aria-live="polite" aria-atomic="true">
        <div><dt>Réseau</dt><dd>{current.network}</dd></div>
        <div><dt>Débit configuré</dt><dd>{current.speed}</dd></div>
      </dl>
    </figure>
  );
}

export default function MissionExample({ id }) {
  switch (id) {
    case "thales":
      return <NetworkExample />;
    case "milla":
      return (
        <figure className="example">
          <figcaption>Parcours d’une question · Exemple fictif</figcaption>
          <ol className="steps">
            <li>« Où trouver le livret d’accueil ? »</li>
            <li>Le modèle s’appuie sur les consignes et les informations internes.</li>
            <li>« Ouvre la rubrique RH de l’intranet, puis le dossier Accueil. »</li>
          </ol>
        </figure>
      );
    case "catalogue":
      return (
        <figure className="example">
          <figcaption>Mise à jour d’une référence · Schéma simplifié</figcaption>
          <dl className="changes">
            <dt>Avant</dt>
            <dd>La référence et le stock étaient difficiles à repérer lors de la saisie.</dd>
            <dt>Après</dt>
            <dd>La nouvelle interface met ces deux informations en évidence pour faciliter la vérification des quantités.</dd>
          </dl>
        </figure>
      );
    default:
      return null;
  }
}
