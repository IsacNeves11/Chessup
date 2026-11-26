function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner container">
        <a className="brand brand-footer" href="#inicio" aria-label="Chess Up - Início">
          <img src="./imagens/logo-chessup.png" alt="Logo do Chess Up" />
        </a>
        <p>Chess Up — xadrez e tecnologia.</p>
        <a className="footer-github" href="https://github.com/IsacNeves11/Chessup" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </footer>
  );
}

export default Footer;