export default function BarreRecherche({ recherche, onRechercheChange }) {
  return (
    <div className="barre-recherche">
      <label htmlFor="champ-recherche">Rechercher un article :</label>
      <input
        id="champ-recherche"
        type="text"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
        placeholder="Filtrer par titre..."
      />
    </div>
  );
}