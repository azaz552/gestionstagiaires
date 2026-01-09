import { createSlice } from "@reduxjs/toolkit";

const initialState = {
 list: [
  {
    id: 1,
    nom: "El Amrani",
    prenom: "Yassine",
    filiere: "DEV",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    nom: "Benali",
    prenom: "Sara",
    filiere: "ID",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 3,
    nom: "Fassi",
    prenom: "Omar",
    filiere: "DEV",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    nom: "Tahiri",
    prenom: "Imane",
    filiere: "Réseaux",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    id: 5,
    nom: "Alaoui",
    prenom: "Hamza",
    filiere: "ID",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    id: 6,
    nom: "Zahraoui",
    prenom: "Khadija",
    filiere: "DEV",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    id: 7,
    nom: "Berrada",
    prenom: "Ayoub",
    filiere: "Réseaux",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
  },
  {
    id: 8,
    nom: "Chraibi",
    prenom: "Salma",
    filiere: "ID",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
  },
  {
    id: 9,
    nom: "El Idrissi",
    prenom: "Anas",
    filiere: "DEV",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
  },
  {
    id: 10,
    nom: "Lahlou",
    prenom: "Hind",
    filiere: "Réseaux",
    image: "https://randomuser.me/api/portraits/women/10.jpg",
  }
],

  selectedStagiaire: null,
  search: "",
  filiere: "ALL",
};

const stagiairesSlice = createSlice({
  name: "stagiaires",
  initialState,
  reducers: {
    addStagiaire(state, action) {
      state.list.push(action.payload);
    },

    updateStagiaire(state, action) {
      const index = state.list.findIndex(
        s => s.id === action.payload.id
      );
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },

    deleteStagiaire(state, action) {
      state.list = state.list.filter(
        s => s.id !== action.payload
      );

      if (state.selectedStagiaire?.id === action.payload) {
        state.selectedStagiaire = null;
      }
    },

    selectStagiaire(state, action) {
      state.selectedStagiaire = action.payload;
    },

    clearSelection(state) {
      state.selectedStagiaire = null;
    },

    setSearch(state, action) {
      state.search = action.payload;
    },

    setFiliere(state, action) {
      state.filiere = action.payload;
    },
  },
});

export const {
  addStagiaire,
  updateStagiaire,
  deleteStagiaire,
  selectStagiaire,
  clearSelection,
  setSearch,
  setFiliere,
} = stagiairesSlice.actions;

export default stagiairesSlice.reducer;
