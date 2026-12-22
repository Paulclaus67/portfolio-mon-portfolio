"use client";

import { useState, useEffect } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export default function CopyAction({ value, en = false }) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (status !== "ok") return;
    const id = setTimeout(() => setStatus(""), 2600);
    return () => clearTimeout(id);
  }, [status]);

  const Icon = status === "ok" ? Check : value ? Copy : Share2;
  const label = value ? (en ? "Copy email" : "Copier l’adresse") : (en ? "Share project" : "Partager le projet");
  async function copy() {
    const text = value || location.origin + location.pathname;
    if (!value && navigator.share) {
      try { await navigator.share({ title: document.title, url: text }); return; }
      catch (error) { if (error.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(text); setStatus("ok"); }
    catch { setStatus(text); }
  }
  return (
    <div className="copy-action">
      <button onClick={copy} aria-live="polite">
        <Icon size={17} aria-hidden="true" />
        {status === "ok" ? (en ? "Copied" : value ? "Adresse copiée" : "Lien copié") : label}
      </button>
      {status && status !== "ok" && <input readOnly aria-label={label} value={status} onFocus={e => e.target.select()} />}
    </div>
  );
}
