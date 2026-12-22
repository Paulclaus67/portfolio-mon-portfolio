"use client";

import { useState } from "react";

const minutes = [32, 41, 37, 48, 54];
export default function WorkoutExample({ en }) {
  const [selected, select] = useState(4);
  const date = i => (3 + 7 * i) + (en ? " May" : " mai");
  return (
    <figure className="workout example">
      <figcaption>{en ? "Workout duration · Sample data" : "Durée des séances · Données fictives"}</figcaption>
      <div className="workout-plot">
        {minutes.map((value, i) => <button key={i} aria-pressed={i === selected} onClick={() => select(i)}
          aria-label={date(i) + ", " + value + " min"}>
          <span className="workout-bar" style={{ height: value / 60 * 100 + "%" }} />
          <span>{date(i)}</span>
        </button>)}
      </div>
      <strong className="workout-result" role="status">{date(selected)} · {minutes[selected]} min</strong>
    </figure>
  );
}
