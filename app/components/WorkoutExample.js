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

export default function WorkoutExample() {
  const [selected, setSelected] = useState(sessions.length - 1);
  const session = sessions[selected];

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
