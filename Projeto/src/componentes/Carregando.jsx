export default function Carregando({ texto = "Carregando filmes..." }) {
  return (
    <div className="carregando" role="status">
      <span className="carregando__bobina" aria-hidden="true" />
      <p>{texto}</p>
    </div>
  );
}
