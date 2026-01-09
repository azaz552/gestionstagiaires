import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addStagiaire,
  updateStagiaire,
  clearSelection,
} from "../features/stagiaires/stagiairesSlice";

export default function StagiaireForm() {
  const dispatch = useDispatch();
  const selected = useSelector(
    state => state.stagiaires.selectedStagiaire
  );

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [filiere, setFiliere] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (selected) {
      setNom(selected.nom);
      setPrenom(selected.prenom);
      setFiliere(selected.filiere);
      setImage(selected.image);
    }
  }, [selected]);

  const submit = (e) => {
    e.preventDefault();

    if (selected) {
      dispatch(
        updateStagiaire({
          id: selected.id,
          nom,
          prenom,
          filiere,
          image,
        })
      );
    } else {
      dispatch(
        addStagiaire({
          id: Date.now(),
          nom,
          prenom,
          filiere,
          image: image || "https://via.placeholder.com/150",
        })
      );
    }

    setNom("");
    setPrenom("");
    setFiliere("");
    setImage("");
    dispatch(clearSelection());
  };

  return (
    <form className="form-container" onSubmit={submit}>
    <h2>📝{selected ?" Modifier Stagiaire" : "Ajouter Stagiaire"}</h2>

      <input
        placeholder="Nom"
        value={nom}
        onChange={e => setNom(e.target.value)}
        required
      />

      <input
        placeholder="Prénom"
        value={prenom}
        onChange={e => setPrenom(e.target.value)}
        required
      />

      <input
        placeholder="Filière"
        value={filiere}
        onChange={e => setFiliere(e.target.value)}
        required
      />

      <input
        placeholder="URL de l'image"
        value={image}
        onChange={e => setImage(e.target.value)}
      />

      <button type="submit">
        👤➕{selected ? "Modifier" : "Ajouter"}
      </button>
    </form>
  );
}
