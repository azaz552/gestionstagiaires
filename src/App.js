import "./App.css";
import FilterBar from "./components/FilterBar";
import StagiairesList from "./components/StagiairesList";
import StagiaireForm from "./components/StagiaireForm";

export default function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">🧑‍💼Gestion des Stagiaires</h1>

      <FilterBar />

      <StagiaireForm />
      <StagiairesList />
    </div>
  );
}
