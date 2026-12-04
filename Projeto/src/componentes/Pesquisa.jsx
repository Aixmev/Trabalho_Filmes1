import { useId, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Pesquisa({ valorInicial = "", compacto = false }) {
  const [termo, setTermo] = useState(valorInicial);
  const navigate = useNavigate();
  const id = useId();

  function enviar(evento) {
    evento.preventDefault();
    const texto = termo.trim();
    if (!texto) return;
    navigate(`/busca?q=${encodeURIComponent(texto)}`);
  }

  return (
    <form
      className={compacto ? "pesquisa pesquisa--compacta" : "pesquisa"}
      onSubmit={enviar}
      role="search"
    >
      <label htmlFor={id} className="sr-only">
        Pesquisar filme pelo nome
      </label>
      <input
        id={id}
        type="search"
        placeholder="Pesquisar filme pelo nome"
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
      />
      <button type="submit" className="botao botao--ouro">
        Pesquisar
      </button>
    </form>
  );
}
