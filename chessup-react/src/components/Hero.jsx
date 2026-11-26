function Hero() {
  return (
    <section className="hero container" id="inicio">
      <div className="hero-content">
        <span className="eyebrow">♟ Xadrez + tecnologia</span>
        <h1>Seu próximo movimento começa aqui. <span>Aprenda. Pratique. Evolua.</span></h1>
        <p className="hero-description">Uma demonstração visual do Chess Up: uma plataforma pensada para apresentar o xadrez, partidas, desafios e conteúdos para iniciantes.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#tabuleiro">Ver tabuleiro <span aria-hidden="true">↓</span></a>
          <a className="button button-secondary" href="#problemas">Conhecer desafios</a>
        </div>
        <div className="hero-highlights"><span>Aprendizado</span><span>Partidas demonstrativas</span><span>Design responsivo</span></div>
      </div>
      <div className="hero-visual">
        <img src="./imagens/logo-chessup.png" alt="Logo do Chess Up com uma peça de xadrez" />
        <p>Pense. Planeje. Desenvolva.</p>
      </div>
    </section>
  );
}

export default Hero;