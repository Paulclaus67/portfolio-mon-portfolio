"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

const deadlines = { Basse: "demain à 9 h", Normale: "17 h", Haute: "13 h", Critique: "10 h" };
const initial = {
  owner: "",
  priority: "Critique",
  status: "Ouvert",
  history: ["Ticket créé à 9 h par le service logistique."],
};

export function useTicket() {
  const [ticket, setTicket] = useState(initial);
  const { owner, priority, status, history } = ticket;
  const done = status === "Résolu";

  function change(fields, event) {
    setTicket({ ...ticket, ...fields, history: [event, ...history] });
  }

  function progress() {
    if (done) change({ status: "Ouvert", owner: "" }, "Ticket rouvert.");
    else if (status === "Ouvert") change({ status: "En cours", owner: owner || "Paul" }, "Prise en charge par " + (owner || "Paul") + ".");
    else change({ status: "Résolu" }, "Export rétabli. Incident résolu par " + owner + ".");
  }

  return { ...ticket, deadline: deadlines[priority], change, progress, reset: () => setTicket(initial) };
}

export function TicketPreview({ ticket }) {
  const { owner, priority, deadline, status, progress, reset } = ticket;
  return (
    <figure>
      <div className="panel">
        <div className="bar"><i className="logo" /><b>IncidentFlow</b>Logistique <span className="avatar">PC</span></div>
        <div className="overview">
          <div className="crumb">Incidents　 /　 Logistique　 /　 INC-042</div>
          <h4>Export du stock impossible</h4>
          <p>Le fichier est vide. Le transporteur arrive à 11 h.</p>
          <div className="facts">
            <div><span>Priorité</span><b className={priority === "Critique" ? "red" : ""}>{priority}</b></div>
            <div><span>Responsable</span><b>{owner || "À attribuer"}</b></div>
            <div><span>Échéance</span><b>{deadline}</b></div>
          </div>
          <div className="log">
            <b role="status"><i className="dot" />{status}</b>
            <button onClick={progress}>{status === "Ouvert" ? "Prendre en charge" : status === "Résolu" ? "Rouvrir" : "Résoudre"}</button>
          </div>
        </div>
      </div>
      <figcaption className="note">Démo locale · Ticket fictif<button onClick={reset}>Recommencer</button></figcaption>
    </figure>
  );
}

export default function IncidentDemo({ detail, ticket }) {
  const { owner, priority, status, history, change, progress, reset } = ticket;
  const done = status === "Résolu";
  return (
    <div className="demo">
      <p className="pixel-label">Démo locale · Ticket fictif</p>
      <div className="ticket">
        <p className="ticket-status" role="status">INC-042 <strong>{status}</strong></p>
        <h3>Export du stock impossible</h3>
        <p>L’équipe logistique obtient un fichier vide. Le transporteur arrive à 11 h.</p>
        <div className="fields">
          <label>Attribuer à
            <select disabled={done} value={owner} onChange={({ target }) =>
              change({ owner: target.value }, "Attribution à " + target.value + ".")}>
              <option value="" disabled>Choisir une personne</option>
              <option>Paul</option><option>Camille</option><option>Lou</option>
            </select>
          </label>
          <label>Priorité
            <select disabled={done} value={priority} onChange={({ target }) =>
              change({ priority: target.value }, "Priorité " + target.value.toLowerCase() + ".")}>
              {Object.keys(deadlines).map(p => <option key={p}>{p}</option>)}
            </select>
          </label>
        </div>
        <p aria-live="polite">Échéance simulée à partir de 9&nbsp;h → <strong>{deadlines[priority]}</strong></p>
        <div className="ticket-actions">
          <button className="primary" disabled={!owner} onClick={progress}>
            {done ? "Rouvrir" : status === "Ouvert" ? "Prendre en charge" : "Résoudre"}
          </button>
          <button className="reset" onClick={reset}><RotateCcw size={16}/> Recommencer</button>
        </div>
        <p className="latest" aria-live="polite">{!owner ? "Attribuez le ticket pour commencer." : history[0]}</p>
      </div>
      <details>
        <summary>Historique du ticket ({history.length})</summary>
        <ol>{history.map((item, index) => <li key={history.length - index}>{item}</li>)}</ol>
      </details>
      <details open>
        <summary>Comment fonctionne IncidentFlow ?</summary>
        <p>Cette démo fonctionne dans le navigateur avec des délais fictifs. Elle n’envoie rien au serveur.</p>
        <figure className="example">
          <figcaption>Architecture du projet · Schéma simplifié</figcaption>
          <ol className="steps">
            <li><strong>Interface web</strong> · L’équipe attribue un ticket et choisit sa priorité.</li>
            <li><strong>API REST en ASP.NET Core</strong> · Les services en C# appliquent les règles de gestion du ticket.</li>
            <li><strong>Base SQL</strong> · Le ticket est lié aux utilisateurs, au service et au journal d’activité.</li>
          </ol>
        </figure>
        <p>{detail}</p>
      </details>
    </div>
  );
}
