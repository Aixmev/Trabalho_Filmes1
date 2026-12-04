import { Link } from "react-router-dom";
import { paraLista, posterGrande, temValor, traduzirGenero } from "../utilidades/formatar";

export default function Banner({ filme }) {
  const poster = posterGrande(filme.Poster);

  return (
    <section className="banner" aria-label="Filme em destaque">
      {poster && (
        <div className="banner__fundo" style={{ backgroundImage: `url(${poster})` }} aria-hidden="true" />
      )}
      <div className="container banner__conteudo">
        {poster && <img className="banner__poster" src={poster} alt={`Pôster de ${filme.Title}`} />}

        <div className="banner__texto">
          <p className="selo">Em cartaz na Nezha</p>
          <h1>{filme.Title}</h1>
          <p className="banner__meta">
            <span>{filme.Year}</span>
            {temValor(filme.Runtime) && <span>{filme.Runtime}</span>}
            {paraLista(filme.Genre).map((g) => (
              <span key={g} className="chip">{traduzirGenero(g)}</span>
            ))}
          </p>
          {temValor(filme.Plot) && <p className="banner__sinopse">{filme.Plot}</p>}
          <div className="banner__acoes">
            <Link to={`/filme/${filme.imdbID}`} className="botao botao--cortina">
              Ver detalhes
            </Link>
            <Link to="/catalogo" className="botao botao--contorno">
              Explorar o catálogo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
