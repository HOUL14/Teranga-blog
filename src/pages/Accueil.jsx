import { useState, useEffect } from "react";
import { Link, useOutletContext } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";
import ListeArticles from "../components/ListeArticles";

export default function Accueil() {
  const { favoris, onToggleFavori } = useOutletContext();
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerDerniersArticles() {
      setChargement(true);
      setErreur(null);
      try {
        const res = await fetch(`${API_URL}/posts?_limit=3`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Erreur HTTP : ${res.status}`);
        }
        const data = await res.json();
        setArticles(data);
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

    chargerDerniersArticles();
    return () => controller.abort();
  }, []);

  return (
    <section className="page-accueil">
      <h1>Bienvenue sur Teranga Blog</h1>
      <p>
        Découvrez les derniers articles rédigés par la communauté Teranga
        Academy.
      </p>

      <h2>Derniers articles</h2>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={articles}
          favoris={favoris}
          onToggleFavori={onToggleFavori}
        />
      </EtatRequete>

      <p>
        <Link to="/articles">Voir tous les articles →</Link>
      </p>
    </section>
  );
}