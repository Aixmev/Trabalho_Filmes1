import { Link, NavLink } from "react-router-dom";
import Pesquisa from "./Pesquisa";

export default function Header() {
  return (
    <header className="header">
      <div className="container header__conteudo">
        <Link to="/" className="logo" aria-label="Matinê, página inicial">
          <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="#c8323c" />
            <path d="M12 9l12 7-12 7z" fill="#f2b632" />
          </svg>
          <span>Nezha</span>
        </Link>

        <nav className="header__nav" aria-label="Principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
        </nav>

        <Pesquisa compacto />
      </div>
    </header>
  );
}
