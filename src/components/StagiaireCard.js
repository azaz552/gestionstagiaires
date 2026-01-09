import { useDispatch } from "react-redux";
import {
  selectStagiaire,
  deleteStagiaire,
} from "../features/stagiaires/stagiairesSlice";

export default function StagiaireCard({ stagiaire }) {
  const dispatch = useDispatch();

  const supprimer = () => {
    if (window.confirm("Supprimer ce stagiaire ?")) {
      dispatch(deleteStagiaire(stagiaire.id));
    }
  };

  return (
    <div className="stagiaire-card" >
      <img src={stagiaire.image} alt={stagiaire.nom} />

      <div className="card-body">
        <h3>{stagiaire.nom} {stagiaire.prenom}</h3>
        <p>{stagiaire.filiere}</p>

        <div style={{ display: "flex", gap: 10 }} className="action-buttons">
          <button className="btn-edit" onClick={() => dispatch(selectStagiaire(stagiaire))}>✏️👤
            Modifier
          </button>

          <button className="btn-delete"
            onClick={supprimer}
            style={{ background: "#e74c3c", color: "white" }}
          >🗑️
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
