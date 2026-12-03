import { useAuth } from "../context/AuthContext.jsx";
import InstallAppButton from "./InstallAppButton.jsx";

function Header({ currentPage = "inicio" }) {
  const { user } = useAuth();
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Navegação principal">
        <a className="brand" href="#inicio" aria-label="Chess Up - Início">
          <img src="./imagens/logo-chessup.png" alt="Logo do Chess Up" />
        </a>
        <input className="menu-checkbox" type="checkbox" id="menu-checkbox" aria-label="Abrir menu de navegação" />
        <label className="menu-toggle" htmlFor="menu-checkbox" aria-hidden="true"><span></span><span></span><span></span></label>
        <label className="menu-overlay" htmlFor="menu-checkbox" aria-label="Fechar menu"></label>
        <div className="nav-links" id="nav-links">
          <a className="menu-brand" href="#inicio" aria-label="Chess Up - Início"><img src="./imagens/logo-chessup.png" alt="Chess Up" /></a>
          <a className={"nav-link" + (currentPage === "inicio" ? " active" : "")} href="#inicio" aria-current={currentPage === "inicio" ? "page" : undefined}><span aria-hidden="true">⌂</span><span>Início</span></a>
          <a className="nav-link" href="#tabuleiro"><span aria-hidden="true">♟</span><span>Jogar</span></a>
          <a className="nav-link" href="#problemas"><span aria-hidden="true">▦</span><span>Desafios</span></a>
          <a className="nav-link" href="#partidas"><span aria-hidden="true">♜</span><span>Partidas</span></a>
          <a className="nav-link" href="#aprendizado"><span aria-hidden="true">◈</span><span>Aprender</span></a>
          <a className={"nav-link" + (currentPage === "suporte" ? " active" : "")} href="#suporte"><span aria-hidden="true">?</span><span>Suporte</span></a>
          <a className={"nav-link" + (currentPage === "sobre" ? " active" : "")} href="#sobre"><span>Sobre mim</span></a>
          <a className="nav-cta" href="#conta"><span aria-hidden="true">♙</span><span>{user ? "Minha conta" : "Entrar"}</span></a>
          <InstallAppButton />
        </div>
      </nav>
    </header>
  );
}

export default Header;