import { useEffect, useState } from "react";
import Categorias from "../componentes/Categorias";
import ListaFilmes from "../componentes/ListaFilmes";
import Carregando from "../componentes/Carregando";
import MensagemErro from "../componentes/MensagemErro";
import Pesquisa from "../componentes/Pesquisa";
import { carregarCatalogo } from "../servicos/omdb";
import { GENEROS } from "../configuracoes/api";

export default function Catalogo() {
  const [filmes, setFilmes] = useState([]);
  const [genero, setGenero] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    setErro("");

    carregarCatalogo()
      .then((lista) => ativo && setFilmes(lista))
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false));

    return () => {
      ativo = false;
    };
  }, [tentativa]);

  const filmesFiltrados = genero
    ? filmes.filter((f) => f.Genre && f.Genre.split(", ").includes(genero))
    : filmes;

  const rotuloGenero = GENEROS.find((g) => g.valor === genero)?.rotulo;

  return (
    <div className="container secao">
      <h1>Catálogo</h1>
      <p className="subtitulo">Escolha um gênero ou pesquise pelo nome do filme.</p>

      <Pesquisa />
      <Categorias selecionado={genero} aoSelecionar={setGenero} />

      {carregando && <Carregando />}
      {erro && <MensagemErro mensagem = {erro} aoTentarNovamente={() => setTentativa((t) => t + 1)} />}
      {!carregando && !erro && (
        <ListaFilmes
          filmes={filmesFiltrados}
          mensagemVazia={`Nenhum filme de ${rotuloGenero?.toLowerCase()} no catálogo por enquanto. Tente outro gênero.`}
        />
      )}
    </div>
  );
}
