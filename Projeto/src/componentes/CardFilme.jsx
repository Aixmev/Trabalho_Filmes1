import { Link } from "react-router-dom";
import { temValor } from "../utilidades/formatar";

export default function CardFilme({ filme }) {
  return (
    <Link to={`/filme/${filme.imdbID}`} className="card">
      <div className="card__poster">
        {temValor(filme.Poster) ? (
          <img src={filme.Poster} alt={`Pôster de ${filme.Title}`} loading="lazy" />
        ) : (
          <div className="card__sem-poster">Sem pôster</div>
        )}
        {temValor(filme.imdbRating) && (
          <span className="ingresso" title="Nota no IMDb">
            ★ {filme.imdbRating}
          </span>
        )}
      </div>
      <div className="card__info">
        <h3>{filme.Title}</h3>
        <p>{filme.Year}</p>
      </div>
    </Link>
  );
}
