import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Carregando from "../componentes/Carregando";
import MensagemErro from "../componentes/MensagemErro";
import { buscarDetalhes } from "../servicos/omdb";
import { paraLista, posterGrande, temValor, traduzirGenero } from "../utilidades/formatar";

export default function Detalhes() {
  const { imdbId } = useParams();
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    setErro("");
    window.scrollTo({ top: 0 });

    buscarDetalhes(imdbId, "full")
      .then((dados) => ativo && setFilme(dados))
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false));

    return () => {
      ativo = false;
    };
  }, [imdbId]);

  if (carregando) return <Carregando texto="Carregando detalhes..." />;

  if (erro) {
    return (
      <div className="container secao">
        <MensagemErro mensagem={erro} />
        <Link to="/catalogo" className="botao botao--contorno">Voltar ao catálogo</Link>
      </div>
    );
  }

  const poster = posterGrande(filme.Poster);
  const elenco = paraLista(filme.Actors);

  return (
    <article className="container secao detalhes">
      <Link to="/catalogo" className="voltar">Voltar ao catálogo</Link>

      <div className="detalhes__grade">
        {poster ? (
          <img className="detalhes__poster" src={poster} alt={`Pôster de ${filme.Title}`} />
        ) : (
          <div className="detalhes__poster card__sem-poster">Sem pôster</div>
        )}

        <div>
          <h1>{filme.Title}</h1>

          <p className="detalhes__chips">
            {paraLista(filme.Genre).map((g) => (
              <span key={g} className="chip">{traduzirGenero(g)}</span>
            ))}
          </p>

          {temValor(filme.imdbRating) && (
            <div className="nota">
              <span className="ingresso ingresso--grande">★ {filme.imdbRating}</span>
              <span className="nota__texto">
                Nota no IMDb
                {temValor(filme.imdbVotes) && <> com {filme.imdbVotes} avaliações</>}
              </span>
            </div>
          )}

          {temValor(filme.Plot) && <p className="detalhes__sinopse">{filme.Plot}</p>}

          <dl className="ficha">
            <div><dt>Ano de lançamento</dt><dd>{filme.Year}</dd></div>
            {temValor(filme.Runtime) && <div><dt>Duração</dt><dd>{filme.Runtime}</dd></div>}
            {temValor(filme.Rated) && <div><dt>Classificação indicativa</dt><dd>{filme.Rated}</dd></div>}
            {temValor(filme.Director) && <div><dt>Direção</dt><dd>{filme.Director}</dd></div>}
            {elenco.length > 0 && <div><dt>Elenco principal</dt><dd>{elenco.join(", ")}</dd></div>}
          </dl>

          <a
            className="botao botao--contorno"
            href={`https://www.imdb.com/title/${filme.imdbID}/`}
            target="_blank"
            rel="noreferrer"
          >
            Ver no IMDb
          </a>
        </div>
      </div>
    </article>
  );
}
