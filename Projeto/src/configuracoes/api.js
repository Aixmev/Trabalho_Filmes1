export const API_KEY = import.meta.env.VITE_OMDB_API_KEY || "e3cb90d3";
export const API_URL = "https://www.omdbapi.com/";

export const FILME_DESTAQUE = "tt0816692";

export const RECOMENDADOS = [
  "tt0468569",
  "tt1375666",
  "tt0133093",
  "tt0848228",
  "tt0241527",
  "tt0372784",
  "tt0114709",
  "tt0076759",
];
export const PESQUISAS = [
  "Batman",
  "Avengers",
  "Matrix",
  "Harry Potter",
  "Alien",
  "Toy Story",
  "Scary Movie",
  "The Conjuring",
  "Hangover",
  "Star Wars",
];
export const FILMES_POR_PESQUISA = 4;

export const GENEROS = [
  { rotulo: "Todos", valor: "" },
  { rotulo: "Ação", valor: "Action" },
  { rotulo: "Aventura", valor: "Adventure" },
  { rotulo: "Comédia", valor: "Comedy" },
  { rotulo: "Drama", valor: "Drama" },
  { rotulo: "Terror", valor: "Horror" },
  { rotulo: "Ficção científica", valor: "Sci-Fi" },
];

export const GENEROS_PT = {
  Action: "Ação",
  Adventure: "Aventura",
  Animation: "Animação",
  Biography: "Biografia",
  Comedy: "Comédia",
  Crime: "Crime",
  Documentary: "Documentário",
  Drama: "Drama",
  Family: "Família",
  Fantasy: "Fantasia",
  History: "História",
  Horror: "Terror",
  Music: "Música",
  Musical: "Musical",
  Mystery: "Mistério",
  Romance: "Romance",
  "Sci-Fi": "Ficção científica",
  Sport: "Esporte",
  Thriller: "Suspense",
  War: "Guerra",
  Western: "Faroeste",
};
