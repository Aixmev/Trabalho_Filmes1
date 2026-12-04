export default function MensagemErro({ mensagem, aoTentarNovamente }) {
  return (
    <div className="erro" role="alert">
      <h2>Algo deu errado</h2>
      <p>{mensagem}</p>
      {aoTentarNovamente && (
        <button type="button" className="botao botao--cortina" onClick={aoTentarNovamente}>
          Tentar novamente
        </button>
      )}
    </div>
  );
}
