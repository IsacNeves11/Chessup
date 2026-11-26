function Header() {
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
          <a className="nav-link active" href="#inicio" aria-current="page"><span aria-hidden="true">⌂</span><span>Início</span></a>
          <a className="nav-link" href="#tabuleiro"><span aria-hidden="true">♟</span><span>Jogar</span></a>
          <a className="nav-link" href="#problemas"><span aria-hidden="true">▦</span><span>Desafios</span></a>
          <a className="nav-link" href="#partidas"><span aria-hidden="true">♜</span><span>Partidas</span></a>
          <a className="nav-link" href="#aprendizado"><span aria-hidden="true">◈</span><span>Aprender</span></a>
          <a className="nav-link" href="../suporte.html"><span aria-hidden="true">?</span><span>Suporte</span></a>
          <a className="nav-cta" href="../sobre.html"><span>Sobre mim</span><span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>
  );
}

export default Header;