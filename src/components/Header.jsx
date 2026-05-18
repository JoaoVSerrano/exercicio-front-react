import { Link, useLocation } from "react-router-dom";

function NavLink({ to, children }) {
  const location = useLocation();
  const isContact = to === "/contato";
  const targetHash = to.startsWith("/#") ? to.slice(1) : "";
  const isHomeLink = to === "/#home";
  const isActive = isContact
    ? location.pathname === "/contato"
    : location.pathname === "/" &&
      (location.hash === targetHash || (isHomeLink && location.hash === ""));

  return (
    <Link to={to} className={`menu-link${isActive ? " menu-link-ativo" : ""}`}>
      {children}
    </Link>
  );
}

export default function Header() {
  return (
    <header className="cabecalho-principal">
      <Link to="/" className="marca">
        Pizzaria Fatec
      </Link>
      <nav className="menu" aria-label="Navegação principal">
        <ul>
          <li>
            <NavLink to="/#home">Home</NavLink>
          </li>
          <li>
            <NavLink to="/#sabores">Sabores</NavLink>
          </li>
          <li>
            <NavLink to="/#carrinho-container">Carrinho</NavLink>
          </li>
          <li>
            <NavLink to="/contato">Contato</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
