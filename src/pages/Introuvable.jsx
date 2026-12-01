import { Link } from "react-router";

export default function Introuvable() {
  return (
    <section className="page-introuvable">
      <h1>404 - Page introuvable</h1>
      <p>L'adresse demandée n'existe pas sur Teranga Blog.</p>
      <Link to="/">Retourner à l'accueil</Link>
    </section>
  );
}