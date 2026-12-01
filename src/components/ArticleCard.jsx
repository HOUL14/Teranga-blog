import { Link } from "react-router";

export default function ArticleCard({ article, estFavori, onToggleFavori }) {
  const extrait =
    article.body.length > 120
      ? article.body.slice(0, 120) + "..."
      : article.body;

  return (
    <article className="article-card">
      <h3>
        <Link to={`/articles/${article.id}`}>{article.title}</Link>
      </h3>
      <p>{extrait}</p>
      <div className="article-card-actions">
        <Link to={`/articles/${article.id}`} className="btn-lire">
          Lire la suite
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavori(article)}
          className={estFavori ? "btn-favori actif" : "btn-favori"}
        >
          {estFavori ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
        </button>
      </div>
    </article>
  );
}