"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

const deadlines = { low: ["demain à 9 h", "tomorrow 9 am"], normal: ["17 h", "5 pm"], high: ["13 h", "1 pm"], critical: ["10 h", "10 am"] };
const initial = { owner: "", priority: "critical", status: "open", history: [] };

export function useTicket(en = false) {
  const [ticket, setTicket] = useState(initial);
  const { owner, priority, status, history } = ticket;
  const labels = en
    ? { open: "Open", taken: "In progress", done: "Resolved", low: "Low", normal: "Normal", high: "High", critical: "Critical" }
    : { open: "Ouvert", taken: "En cours", done: "Résolu", low: "Basse", normal: "Normale", high: "Haute", critical: "Critique" };
  const actions = en ? { open: "Take ticket", taken: "Resolve", done: "Reopen" }
    : { open: "Prendre en charge", taken: "Résoudre", done: "Rouvrir" };

  function change(fields, event) {
    setTicket({ ...ticket, ...fields, history: [event, ...history] });
  }
  function progress() {
    const name = owner || "Paul";
    if (status === "done") change({ status: "open", owner: "" }, en ? "Ticket reopened." : "Ticket rouvert.");
    else if (status === "open") change({ status: "taken", owner: name }, en ? name + " took the ticket." : "Prise en charge par " + name + ".");
    else change({ status: "done" }, en ? "Export restored. Resolved by " + owner + "." : "Export rétabli. Incident résolu par " + owner + ".");
  }
  return {
    ...ticket, en, labels, change, progress, reset: () => setTicket(initial),
    deadline: deadlines[priority][en ? 1 : 0], action: actions[status],
    history: [...history, en ? "Logistics opened this ticket at 9 am." : "Ticket créé à 9 h par le service logistique."],
    title: en ? "Stock export failed" : "Export du stock impossible",
    issue: en ? "The file is empty. The carrier arrives at 11 am." : "Le fichier est vide. Le transporteur arrive à 11 h.",
    restart: en ? "Restart" : "Recommencer",
    caption: en ? "Local demo · Sample ticket" : "Démo locale · Ticket fictif",
  };
}

export function TicketPreview({ ticket }) {
  const { en, labels, owner, priority, deadline, status, progress, reset } = ticket;
  const team = en ? "Logistics" : "Logistique";
  return (
    <figure>
      <div className="panel" data-status={status}>
        <div className="bar"><i className="logo" /><b>IncidentFlow</b>{team} <span className="avatar">PC</span></div>
        <div className="overview">
          <div className="crumb">Incidents　 /　 {team}　 /　 INC-042</div>
          <h4>{ticket.title}</h4>
          <p>{status === "done" ? ticket.history[0] : ticket.issue}</p>
          <div className="facts">
            <div><span>{en ? "Priority" : "Priorité"}</span><b className={priority === "critical" ? "red" : ""}>{labels[priority]}</b></div>
            <div><span>{en ? "Owner" : "Responsable"}</span><b>{owner || (en ? "Unassigned" : "À attribuer")}</b></div>
            <div><span>{en ? "Due by" : "Échéance"}</span><b>{deadline}</b></div>
          </div>
          <div className="log">
            <b role="status"><i className="dot" />{labels[status]}</b>
            <button onClick={progress}>{ticket.action}</button>
          </div>
        </div>
      </div>
      <figcaption className="note">{ticket.caption}<button onClick={reset}>{ticket.restart}</button></figcaption>
    </figure>
  );
}

export default function IncidentDemo({ ticket }) {
  const { en, labels, owner, priority, status, history, change, progress, reset } = ticket;
  const done = status === "done";
  return (
    <div className="demo" data-status={status}>
      <p className="pixel-label">{ticket.caption}</p>
      <div className="ticket">
        <p className="ticket-status" role="status">INC-042 <strong>{labels[status]}</strong></p>
        <h3>{ticket.title}</h3>
        <p>{ticket.issue}</p>
        <div className="fields">
          <label>{en ? "Assign to" : "Attribuer à"}
            <select disabled={done} value={owner} onChange={({ target }) =>
              change({ owner: target.value }, (en ? "Assigned to " : "Attribution à ") + target.value + ".")}>
              <option value="" disabled>{en ? "Paul by default" : "Paul par défaut"}</option>
              <option>Paul</option><option>Camille</option><option>Lou</option>
            </select>
          </label>
          <label>{en ? "Priority" : "Priorité"}
            <select disabled={done} value={priority} onChange={({ target }) =>
              change({ priority: target.value }, (en ? "Priority set to " : "Priorité ") + labels[target.value].toLowerCase() + ".")}>
              {Object.keys(deadlines).map(p => <option key={p} value={p}>{labels[p]}</option>)}
            </select>
          </label>
        </div>
        <p aria-live="polite">{en ? "Due time from 9 am" : "Échéance simulée à partir de 9 h"} → <strong>{ticket.deadline}</strong></p>
        <div className="ticket-actions">
          <button className="primary" onClick={progress}>{ticket.action}</button>
          <button className="reset" onClick={reset}><RotateCcw size={16}/> {ticket.restart}</button>
        </div>
        <p className="latest" aria-live="polite">{history[0]}</p>
      </div>
      <details>
        <summary>{en ? "Ticket history" : "Historique du ticket"} ({history.length})</summary>
        <ol className="steps">{history.map((item, index) => <li key={history.length - index}>{item}</li>)}</ol>
      </details>
    </div>
  );
}

export function StandaloneDemo({ en }) {
  const ticket = useTicket(en);
  return <IncidentDemo ticket={ticket} />;
}
