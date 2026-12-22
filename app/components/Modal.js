"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({ en, title, children, onClose, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={className}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-content">
        <header className="modal-bar">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label={en ? "Close" : "Fermer"}><X /></button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
