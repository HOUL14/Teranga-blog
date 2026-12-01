import { useState, useEffect } from "react";
import { Link } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";

export default function Auteurs() {
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerAuteurs() {
      setChargement(true);
      setErreur(null);
      try {
        const res = await fetch(`${API_URL}/users`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("Impossible de charger la liste des auteurs.");
        }
        const data = await res.json();
        setAuteurs(data);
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

    chargerAuteurs();
    return () => controller.abort();
  }, []);

  return (
    <section className="page-auteurs">
      <h1>Nos Auteurs</h1>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <div className="liste-auteurs">
          {auteurs.map((auteur) => (
            <div key={auteur.id} className="auteur-card">
              <h3>
                <Link to={`/auteurs/${auteur.id}`}>{auteur.name}</Link>
              </h3>
              <p>@{auteur.username}</p>
              <p>{auteur.email}</p>
              <p>Entreprise : {auteur.company?.name}</p>
            </div>
          ))}
        </div>
      </EtatRequete>
    </section>
  );
}