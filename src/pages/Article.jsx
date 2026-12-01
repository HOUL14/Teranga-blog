import { useState, useEffect } from "react";
import { useParams, Link, useOutletContext } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";
import ListeCommentaires from "../components/ListeCommentaires";
import CommentaireForm from "../components/CommentaireForm";

export default function Article() {
  const { id } = useParams();
  const { favoris, onToggleFavori } = useOutletContext();

  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerArticleEtCommentaires() {
      setChargement(true);
      setErreur(null);
      try {
        const [resArticle, resCommentaires] = await Promise.all([
          fetch(`${API_URL}/posts/${id}`, { signal: controller.signal }),
          fetch(`${API_URL}/posts/${id}/comments`, {
            signal: controller.signal,
          }),
        ]);

        if (!resArticle.ok) {
          throw new Error("Article introuvable.");
        }
        if (!resCommentaires.ok) {
          throw new Error("Erreur lors du chargement des commentaires.");
        }

        const dataArticle = await resArticle.json();
        const dataCommentaires = await resCommentaires.json();

        setArticle(dataArticle);
        setCommentaires(dataCommentaires);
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

    chargerArticleEtCommentaires();
    return () => controller.abort();
  }, [id]);

  function handleAjouterCommentaire(nouveauCommentaire) {
    setCommentaires((prev) => [nouveauCommentaire, ...prev]);
  }

  const estFavori = article
    ? favoris.some((fav) => fav.id === article.id)
    : false;

  return (
    <section className="page-article">
      <p>
        <Link to="/articles">← Retour aux articles</Link>
      </p>

      <EtatRequete chargement={chargement} erreur={erreur}>
        {article && (
          <>
            <article className="article-detail">
              <h1>{article.title}</h1>
              <p>
                Écrit par{" "}
                <Link to={`/auteurs/${article.userId}`}>
                  Auteur #{article.userId}
                </Link>
              </p>
              <button
                type="button"
                onClick={() => onToggleFavori(article)}
                className={estFavori ? "btn-favori actif" : "btn-favori"}
              >
                {estFavori ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
              </button>
              <p className="article-corps">{article.body}</p>
            </article>

            <hr />

            <section className="section-commentaires">
              <h2>Commentaires ({commentaires.length})</h2>
              <CommentaireForm
                onAjouterCommentaire={handleAjouterCommentaire}
              />
              <ListeCommentaires commentaires={commentaires} />
            </section>
          </>
        )}
      </EtatRequete>
    </section>
  );
}