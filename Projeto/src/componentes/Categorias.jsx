import { GENEROS } from "../configuracoes/api";

export default function Categorias({ selecionado, aoSelecionar }) {
  return (
    <div className="categorias" role="group" aria-label="Filtrar por gênero">
      {GENEROS.map((genero) => (
        <button
          key={genero.rotulo}
          type="button"
          className={selecionado === genero.valor ? "categoria categoria--ativa" : "categoria"}
          aria-pressed={selecionado === genero.valor}
          onClick={() => aoSelecionar(genero.valor)}
        >
          {genero.rotulo}
        </button>
      ))}
    </div>
  );
}
