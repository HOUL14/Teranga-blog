import { useState } from "react";
import { NavLink, Link, Outlet } from "react-router";

export default function LayoutPrincipal() {
  // Stockage des objets articles complets pour pouvoir les afficher dans /favoris sans refaire de fetch
  const [favoris, setFavoris] = useState([]);
  // État pour le niveau Or (connexion simulée)
  const [estConnecte, setEstConnecte] = useState(false);

  function handleToggleFavori(article) {
    setFavoris((prevFavoris) => {
      const existe = prevFavoris.some((fav) => fav.id === article.id);
      if (existe) {
        return prevFavoris.filter((fav) => fav.id !== article.id);
      }
      return [...prevFavoris, article];
    });
  }

  return (
    <div className="layout-principal">
      <header className="navbar">
        <Link to="/" className="logo-lien">
          <img
            src="/logo-teranga-blog.png"
            alt="Logo Teranga Blog"
            className="logo-img"
          />
          <span>Teranga Blog</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Accueil
          </NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/auteurs">Auteurs</NavLink>
          <NavLink to="/favoris">Favoris ({favoris.length})</NavLink>
          {estConnecte ? (
            <NavLink to="/mon-espace">Mon espace</NavLink>
          ) : (
            <NavLink to="/connexion">Connexion</NavLink>
          )}
        </nav>
      </header>

      <main className="contenu-principal">
        <Outlet
          context={{
            favoris,
            onToggleFavori: handleToggleFavori,
            estConnecte,
            setEstConnecte,
          }}
        />
      </main>
    </div>
  );
}