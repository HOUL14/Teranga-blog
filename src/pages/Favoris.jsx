import { useOutletContext, Link } from "react-router";
import ListeArticles from "../components/ListeArticles";

export default function Favoris() {
  const { favoris, onToggleFavori } = useOutletContext();

  return (
    <section className="page-favoris">
      <h1>Mes articles favoris ({favoris.length})</h1>

      {favoris.length === 0 ? (
        <div>
          <p>Vous n'avez aucun article en favori pour le moment.</p>
          <Link to="/articles">Parcourir les articles</Link>
        </div>
      ) : (
        <ListeArticles
          articles={favoris}
          favoris={favoris}
          onToggleFavori={onToggleFavori}
        />
      )}
    </section>
  );
}