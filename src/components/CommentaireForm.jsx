import { useState } from "react";

export default function CommentaireForm({ onAjouterCommentaire }) {
  const [nom, setNom] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (nom.trim().length < 2) {
      setErreur("Le nom doit contenir au moins 2 caractères.");
      return;
    }

    if (message.trim().length < 5) {
      setErreur("Le message doit contenir au moins 5 caractères.");
      return;
    }

    onAjouterCommentaire({
      id: Date.now(),
      name: nom.trim(),
      email: "etudiant@teranga-academy.sn",
      body: message.trim(),
    });

    setNom("");
    setMessage("");
    setErreur("");
  }

  return (
    <form onSubmit={handleSubmit} className="commentaire-form">
      <h3>Ajouter un commentaire</h3>
      {erreur && <p className="erreur-formulaire">{erreur}</p>}

      <div>
        <label htmlFor="com-nom">Votre nom :</label>
        <input
          id="com-nom"
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Ex: Aminata"
        />
      </div>

      <div>
        <label htmlFor="com-message">Votre message :</label>
        <textarea
          id="com-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Écrivez votre commentaire..."
          rows="4"
        />
      </div>

      <button type="submit">Publier</button>
    </form>
  );
}