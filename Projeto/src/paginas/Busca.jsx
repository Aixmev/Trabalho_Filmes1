import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Pesquisa from "../componentes/Pesquisa";
import ListaFilmes from "../componentes/ListaFilmes";
import Paginacao from "../componentes/Paginacao";
import Carregando from "../componentes/Carregando";
import MensagemErro from "../componentes/MensagemErro";
import { buscarFilmesDetalhados } from "../servicos/omdb";

const POR_PAGINA = 10;

export default function Busca() {
  const [params, setParams] = useSearchParams();
  const termo = params.get("q") || "";
  const pagina = Number(params.get("page")) || 1;

  const [filmes, setFilmes] = useState([]);
  const [total, setTotal] = useState(0);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!termo) {
      setFilmes([]);
      setTotal(0);
      return;
    }

    let ativo = true;
    setCarregando(true);
    setErro("");

    buscarFilmesDetalhados(termo, pagina)
      .then((res) => {
        if (!ativo) return;
        setFilmes(res.filmes);
        setTotal(res.total);
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false));

    return () => {
      ativo = false;
    };
  }, [termo, pagina]);

  function mudarPagina(nova) {
    setParams({ q: termo, page: nova });
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="container secao">
      <h1>{termo ? `Resultados para “${termo}”` : "Pesquisar filmes"}</h1>
      {termo && !carregando && !erro && total > 0 && (
        <p className="subtitulo">{total} filmes encontrados</p>
      )}

      <Pesquisa key={termo} valorInicial={termo} />

      {!termo && <p className="aviso">Digite o nome de um filme para começar.</p>}
      {carregando && <Carregando texto="Buscando filmes..." />}
      {erro && <MensagemErro mensagem={erro} />}

      {termo && !carregando && !erro && (
        <>
          <ListaFilmes
            filmes={filmes}
            mensagemVazia={`Nenhum filme encontrado para “${termo}”. Confira a grafia ou tente o título em inglês.`}
          />
          <Paginacao
            pagina={pagina}
            totalPaginas={Math.min(Math.ceil(total / POR_PAGINA), 100)}
            aoMudar={mudarPagina}
          />
        </>
      )}
    </div>
  );
}
