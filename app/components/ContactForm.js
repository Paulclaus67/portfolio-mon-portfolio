"use client";

import { useState } from "react";
import { limits, validateContact } from "../contact.mjs";
import { email } from "../data";
import Modal from "./Modal";
import styles from "./ContactForm.module.css";

const empty = { name: "", email: "", message: "" };

function draftLink(fields, en) {
  const subject = en ? "Portfolio enquiry" : "Contact depuis le portfolio";
  const body = [fields.message, fields.name, fields.email].filter(Boolean).join("\r\n\r\n");
  return "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

export default function ContactForm({ en, enabled, open, onClose }) {
  const [values, setValues] = useState(empty);
  const [invalid, setInvalid] = useState([]);
  const [state, setState] = useState("idle");
  const pending = state === "pending";
  const t = (fr, english) => en ? english : fr;
  const labels = {
    name: t("Nom", "Name"),
    email: t("Adresse e-mail", "Email address"),
    message: "Message",
  };
  const errors = {
    name: t("Indique ton nom.", "Enter your name."),
    email: t("Vérifie ton adresse e-mail.", "Check your email address."),
    message: t("Écris au moins 10 caractères.", "Write at least 10 characters."),
  };

  function update(event) {
    const { name, value } = event.target;
    setValues(current => ({ ...current, [name]: value }));
    setInvalid(current => current.filter(key => key !== name));
    setState("idle");
  }

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const { fields, invalid } = validateContact(values);
    setInvalid(invalid);
    if (invalid.length) {
      form.elements.namedItem(invalid[0]).focus();
      return;
    }
    if (!enabled) {
      setState("draft");
      window.location.href = draftLink(fields, en);
      return;
    }
    setState("pending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: form.elements.website.value }),
        signal: AbortSignal.timeout(12000),
      });
      if (response.status === 429) return setState("limited");
      if (!response.ok || !(await response.json()).ok) return setState("error");
      setValues(empty);
      setState("sent");
    } catch {
      setState("error");
    }
  }

  // Keep the draft in memory while this page stays open, never in localStorage.
  if (!open) return null;
  return (
    <Modal title={t("Écrire à Paul", "Contact Paul")} en={en} className={styles.dialog}
      onClose={() => {
        if (state === "sent") setState("idle");
        onClose();
      }}>
      {state === "sent" ? (
        <p role="status">{t("Merci, ton message a été transmis. Je te répondrai par e-mail.", "Thanks, your message was sent. I’ll reply by email.")}</p>
      ) : (
        <form className={styles.form} onSubmit={submit} noValidate aria-busy={pending}>
          {Object.keys(labels).map(key => {
            const Field = key === "message" ? "textarea" : "input";
            const invalidField = invalid.includes(key);
            return (
              <div key={key}>
                <label htmlFor={"contact-" + key}>{labels[key]}</label>
                <Field id={"contact-" + key} name={key} value={values[key]} required readOnly={pending}
                  type={key === "email" ? "email" : undefined}
                  autoComplete={key === "message" ? undefined : key}
                  rows={key === "message" ? 5 : undefined}
                  maxLength={limits[key]} onChange={update}
                  aria-invalid={invalidField}
                  aria-describedby={invalidField ? key + "-error" : undefined} />
                {invalidField && <span id={key + "-error"} role="alert">{errors[key]}</span>}
              </div>
            );
          })}
          <input name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
          <small>{enabled
            ? t("Tes coordonnées et ton message sont transmis à Paul via Formspree pour qu’il puisse te répondre.", "Formspree forwards your details and message to Paul so he can reply.")
            : t("Ta messagerie s’ouvrira avec un brouillon. Tu pourras le relire avant de l’envoyer.", "Your email app will open a draft. Review it there before sending.")}</small>
          <div className={styles.actions}>
            <button type="submit" className="primary" disabled={pending}>
              {pending ? t("Envoi…", "Sending…") : enabled ? t("Envoyer le message", "Send message") : t("Préparer l’e-mail", "Create email draft")}
            </button>
            <a className="line-link" href={draftLink(values, en)}>{t("E-mail direct", "Direct email")} ↗</a>
          </div>
          {state === "limited" && <p role="alert">{t("Trop d’envois. Réessaie dans dix minutes ou utilise l’e-mail direct.", "Too many requests. Try again in ten minutes or use direct email.")}</p>}
          {state === "error" && <p role="alert">{t("Envoi non confirmé. Ton texte est conservé ici. Réessaie ou utilise l’e-mail direct.", "Delivery unconfirmed. Your draft is still here. Retry or use direct email.")}</p>}
          {state === "draft" && <p role="status">{t("L’envoi reste à faire dans ta messagerie. Si elle ne s’ouvre pas, copie ton message et écris à ", "Finish sending in your email app. If it didn’t open, copy your message and email ")}{email}.</p>}
        </form>
      )}
    </Modal>
  );
}
