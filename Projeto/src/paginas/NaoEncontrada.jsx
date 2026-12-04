import { Link } from "react-router-dom";

export default function NaoEncontrado() {
  return (
    <div className="container secao">
      <h1>Página não encontrada</h1>
      <p className="subtitulo">O endereço que você acessou não existe na Nezha.</p>
      <Link to="/" className="botao botao--cortina">Voltar ao início</Link>
    </div>
  );
}
