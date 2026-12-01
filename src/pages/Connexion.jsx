import { useOutletContext, Navigate } from "react-router";

export default function Connexion() {
  const { estConnecte, setEstConnecte } = useOutletContext();

  if (estConnecte) {
    return <Navigate to="/mon-espace" replace />;
  }

  return (
    <section className="page-connexion">
      <h1>Connexion à Teranga Academy</h1>
      <p>Connectez-vous pour accéder à votre espace personnel.</p>
      <button type="button" onClick={() => setEstConnecte(true)}>
        Se connecter en tant qu'étudiant
      </button>
    </section>
  );
}