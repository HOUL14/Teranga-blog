import { useState, useEffect } from "react";
import { useParams, Link, useOutletContext } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";
import ListeArticles from "../components/ListeArticles";

export default function Auteur() {
  const { id } = useParams();
  const { favoris, onToggleFavori } = useOutletContext();

  const [auteur, setAuteur] = useState(null);
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerAuteurEtArticles() {
      setChargement(true);
      setErreur(null);
      try {
        const [resAuteur, resArticles] = await Promise.all([
          fetch(`${API_URL}/users/${id}`, { signal: controller.signal }),
          fetch(`${API_URL}/posts?userId=${id}`, {
            signal: controller.signal,
          }),
        ]);

        if (!resAuteur.ok) {
          throw new Error("Auteur introuvable.");
        }
        if (!resArticles.ok) {
          throw new Error("Impossible de charger les articles de cet auteur.");
        }

        const dataAuteur = await resAuteur.json();
        const dataArticles = await resArticles.json();

        setAuteur(dataAuteur);
        setArticles(dataArticles);
      } catch (err) {
        if (err.name !== "AbortError") {
          setErreur(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerAuteurEtArticles();
    return () => controller.abort();
  }, [id]);

  return (
    <section className="page-auteur">
      <p>
        <Link to="/auteurs">← Retour aux auteurs</Link>
      </p>

      <EtatRequete chargement={chargement} erreur={erreur}>
        {auteur && (
          <>
            <div className="fiche-auteur">
              <h1>{auteur.name}</h1>
              <p>Pseudo : @{auteur.username}</p>
              <p>Email : {auteur.email}</p>
              <p>Téléphone : {auteur.phone}</p>
              <p>Entreprise : {auteur.company?.name}</p>
            </div>

            <h2>Articles publiés par {auteur.name}</h2>
            <ListeArticles
              articles={articles}
              favoris={favoris}
              onToggleFavori={onToggleFavori}
            />
          </>
        )}
      </EtatRequete>
    </section>
  );
}