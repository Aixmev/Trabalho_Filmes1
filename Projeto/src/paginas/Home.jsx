import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Banner from "../componentes/Banner";
import ListaFilmes from "../componentes/ListaFilmes";
import Carregando from "../componentes/Carregando";
import MensagemErro from "../componentes/MensagemErro";
import { buscarDetalhes } from "../servicos/omdb";
import { FILME_DESTAQUE, RECOMENDADOS } from "../configuracoes/api";

export default function Home() {
  const [destaque, setDestaque] = useState(null);
  const [recomendados, setRecomendados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    setErro("");

    async function carregar() {
      try {
        const [filmeDestaque, ...outros] = await Promise.all([
          buscarDetalhes(FILME_DESTAQUE),
          ...RECOMENDADOS.map((id) => buscarDetalhes(id)),
        ]);
        if (!ativo) return;
        setDestaque(filmeDestaque);
        setRecomendados(outros);
      } catch (e) {
        if (ativo) setErro(e.message);
      } finally {
        if (ativo) setCarregando(false);
      }
    }
    carregar();

    return () => {
      ativo = false;
    };
  }, [tentativa]);

  if (carregando) return <Carregando />;
  if (erro) {
    return (
      <div className="container secao">
        <MensagemErro mensagem={erro} aoTentarNovamente={() => setTentativa((t) => t + 1)} />
      </div>
    );
  }

  return (
    <>
      <Banner filme={destaque} />

      <section className="container secao apresentacao">
        <h2>Seu guia para escolher o que assistir</h2>
        <p>
          A Nezha reúne filmes de ação, aventura, comédia, drama, terror e ficção científica. Navegue
          por gênero, pesquise qualquer título e confira nota, elenco e sinopse antes de apertar o play.
        </p>
        <Link to="/catalogo" className="botao botao--ouro">
          Acessar o catálogo
        </Link>
      </section>

      <section className="container secao" aria-labelledby="titulo-recomendados">
        <h2 id="titulo-recomendados">Filmes recomendados</h2>
        <ListaFilmes filmes={recomendados} />
      </section>
    </>
  );
}
