"use client";

import { useState } from "react";

const sessions = [
  { day: 3, weight: 40, reps: [8, 8, 6] },
  { day: 10, weight: 40, reps: [10, 9, 8] },
  { day: 17, weight: 45, reps: [8, 8, 7] },
  { day: 24, weight: 45, reps: [10, 9, 9] },
  { day: 31, weight: 50, reps: [10, 10, 8] },
].map(session => ({
  ...session,
  volume: session.weight * session.reps.reduce((sum, reps) => sum + reps, 0),
}));

const maximum = Math.max(...sessions.map(session => session.volume));
const kg = new Intl.NumberFormat("fr-FR", { style: "unit", unit: "kilogram" });
const repList = new Intl.ListFormat("fr-FR");

export default function WorkoutExample({ preview = false, onOpen }) {
  const [selected, setSelected] = useState(sessions.length - 1);
  const session = sessions[selected];

  if (preview) {
    return (
      <figure className="training">
        <div className="phones">
          <div className="phone">
            <div className="phone-brand">▰ FitForge <span>•••</span></div>
            <em>{session.day} MAI　 /　 SÉANCE A</em>
            <h4>Développé<br />couché</h4>
            <div className="set"><em>Série</em><em>Charge</em><em>Rép.</em></div>
            {session.reps.map((count, i) => (
              <div className="set" key={i}><span>0{i + 1}</span><b>{kg.format(session.weight)}</b><span>{count} ✓</span></div>
            ))}
            <button className="save" onClick={onOpen} aria-haspopup="dialog">Voir la séance</button>
            <em>Enregistré hors ligne</em>
          </div>
          <div className="phone">
            <div className="phone-brand">▰ FitForge <span>•••</span></div>
            <em>PROGRESSION　 /　 MAI</em>
            <h4>{kg.format(session.volume)}</h4><em>Volume par séance</em>
            <div className="graph">
              {sessions.map(({ day, volume }) => (
                <div key={day}><i style={{ height: volume / maximum * 100 + "%" }} /><span>{day}</span></div>
              ))}
            </div>
            <div className="set">Séries <b>{session.reps.length}</b></div>
            <div className="set">Répétitions <b>{session.volume / session.weight}</b></div>
          </div>
        </div>
        <figcaption className="note">Illustration · Données fictives<button onClick={onOpen} aria-haspopup="dialog">Voir l’original</button></figcaption>
      </figure>
    );
  }

  return (
    <figure className="workout example">
      <figcaption>Développé couché · Données fictives</figcaption>
      <div className="workout-heading">
        <strong>Volume par séance</strong>
        <span>Mai</span>
      </div>
      <div className="workout-plot" role="group" aria-label="Choisir la séance à consulter">
        {sessions.map(({ day, volume }, index) => (
          <button type="button" key={day} aria-pressed={selected === index}
            aria-label={day + " mai, " + kg.format(volume)} onClick={() => setSelected(index)}>
            <span className="workout-bar" style={{ height: (volume / maximum * 100) + "%" }} />
            <span>{day}</span>
          </button>
        ))}
      </div>
      <div className="workout-result" aria-live="polite" aria-atomic="true">
        <strong>{session.day} mai · {kg.format(session.volume)} au total</strong>
        <span>{repList.format(session.reps.map(String))} répétitions à {kg.format(session.weight)}</span>
      </div>
    </figure>
  );
}
