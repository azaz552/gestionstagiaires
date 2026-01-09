import { useDispatch, useSelector } from "react-redux";
import { setSearch, setFiliere } from "../features/stagiaires/stagiairesSlice";

export default function FilterBar() {
  const dispatch = useDispatch();
  const { list, filiere } = useSelector(state => state.stagiaires);

  const filieres = ["ALL", ...new Set(list.map(s => s.filiere))];

  return (
    <div style={{ marginBottom: 20 }} className="filter-bar">
      <input
        type="text"
        placeholder="Recherche par nom, prénom ou filière"
        onChange={e => dispatch(setSearch(e.target.value))}
      />

      <select
        value={filiere}
        onChange={e => dispatch(setFiliere(e.target.value))}
      >
        {filieres.map(f => (
          <option key={f} value={f}>{f}</option>
        ))}
      </select>
    </div>
  );
}






















// On utilise map pour récupérer les filières, Set pour éliminer les doublons et le spread operator pour convertir le Set en tableau et ajouter l’option ALL. »