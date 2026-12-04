import CardFilme from "./CardFilme";

export default function ListaFilmes({ filmes, mensagemVazia = "Nenhum filme encontrado." }) {
  if (filmes.length === 0) {
    return <p className="aviso">{mensagemVazia}</p>;
  }

  return (
    <ul className="lista-filmes">
      {filmes.map((filme) => (
        <li key={filme.imdbID}>
          <CardFilme filme={filme} />
        </li>
      ))}
    </ul>
  );
}
