"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { cv } from "../data";
import Modal from "./Modal";

export default function CvViewer({ en = false }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="line-link" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {en ? "CV (FR)" : "Mon CV"} <ArrowRight aria-hidden="true" />
      </button>
      {open && <Modal className="cv-dialog" title={en ? "CV in French" : "CV de Paul Claus"} en={en} onClose={() => setOpen(false)}>
        <div className="cv-links">
          <a href={cv} download><Download size={17}/>{en ? "Download" : "Télécharger"}</a>
          <a href="/Paul_Claus_CV_ATS.pdf" download><Download size={17}/>{en ? "ATS version" : "Version ATS"}</a>
          <a href={cv} target="_blank" rel="noreferrer">{en ? "Open PDF" : "Ouvrir le PDF"} ↗</a>
        </div>
        <object className="cv-object" data={cv + "#view=FitH"} type="application/pdf" aria-label="CV Paul Claus">
          <a href={cv}>Paul Claus · PDF</a>
        </object>
        <a href={cv} className="cv-mobile" target="_blank" rel="noreferrer">
          <Image unoptimized src="/captures/cv.webp" width={1191} height={1684} alt={en ? "View full French CV" : "Consulter le CV complet en PDF"} />
        </a>
      </Modal>}
    </>
  );
}
