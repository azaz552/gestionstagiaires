import { useSelector } from "react-redux";
import StagiaireCard from "./StagiaireCard";

export default function StagiairesList() {
  const { list, search, filiere } = useSelector(state => state.stagiaires);

  const filtered = list.filter(s => {
    const text = (s.nom + s.prenom + s.filiere).toLowerCase();
    const matchSearch = text.includes(search.toLowerCase());
    const matchFiliere = filiere === "ALL" || s.filiere === filiere;
    return matchSearch && matchFiliere;
  });

  return (
    <div style={{ display: "flex", gap: 10 }} className="stagiaires-list">
      {filtered.map(s => (
        <StagiaireCard key={s.id} stagiaire={s} />
      ))}
    </div>
  );
}
