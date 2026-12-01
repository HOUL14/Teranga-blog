import ArticleCard from "./ArticleCard";

export default function ListeArticles({ articles, favoris, onToggleFavori }) {
  if (articles.length === 0) {
    return <p>Aucun article trouvé.</p>;
  }

  return (
    <div className="liste-articles">
      {articles.map((article) => {
        const estFavori = favoris.some((fav) => fav.id === article.id);
        return (
          <ArticleCard
            key={article.id}
            article={article}
            estFavori={estFavori}
            onToggleFavori={onToggleFavori}
          />
        );
      })}
    </div>
  );
}