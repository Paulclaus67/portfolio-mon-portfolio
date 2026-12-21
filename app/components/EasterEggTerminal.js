"use client";

import Modal from "./Modal";

export default function EasterEggTerminal({ onClose }) {
  return (
    <Modal title="Le chat du quai" onClose={onClose} className="secret">
      <pre aria-hidden="true">{` /\\_/\\
( o.o )
 > ^ <`}</pre>
      <p>Tu m’as trouvé. Je garde la clé du mini-jeu de Paul.</p>
      <p>Ferme cette fenêtre, puis tape ce code au clavier ou maintiens le doigt sur le portrait de Paul sur mobile.</p>
      <kbd>↑ ↑ ↓ ↓ ← → ← → B A</kbd>
    </Modal>
  );
}
