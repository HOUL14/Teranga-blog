import { useOutletContext, Navigate, Link } from "react-router";

export default function MonEspace() {
  const { estConnecte, setEstConnecte, favoris } = useOutletContext();

  if (!estConnecte) {
    return <Navigate to="/connexion" replace />;
  }

  return (
    <section className="page-mon-espace">
      <h1>Mon espace étudiant</h1>
      <p>Bienvenue sur votre espace personnel Teranga Academy.</p>
      <p>
        Vous avez actuellement <strong>{favoris.length}</strong> article(s)
        enregistré(s) dans vos <Link to="/favoris">favoris</Link>.
      </p>
      <button type="button" onClick={() => setEstConnecte(false)}>
        Se déconnecter
      </button>
    </section>
  );
}