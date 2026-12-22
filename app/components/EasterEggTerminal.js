"use client";

import Modal from "./Modal";

export default function EasterEggTerminal({ en, onClose }) {
  return (
    <Modal en={en} title={en ? "The cat on the quay" : "Le chat du quai"} onClose={onClose} className="secret">
      <pre aria-hidden="true">{` /\\_/\\
( o.o )
 > ^ <`}</pre>
      <p>{en ? "You found me. I hold the key to Paul’s hidden game." : "Tu m’as trouvé. Je garde la clé du mini-jeu de Paul."}</p>
      <p>{en ? "Close this window, then type the code below or press and hold Paul’s portrait on mobile." : "Ferme cette fenêtre, puis tape ce code au clavier ou maintiens le doigt sur le portrait de Paul sur mobile."}</p>
      <kbd>↑ ↑ ↓ ↓ ← → ← → B A</kbd>
    </Modal>
  );
}
