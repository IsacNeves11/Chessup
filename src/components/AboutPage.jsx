function AboutPage() {
  return (
    <main>
      <section className="about-hero container">
        <div className="profile-card">
          <div className="profile-image-wrap">
            <img className="profile-avatar" src="./imagens/avatar.jpg" alt="Avatar de Isac" />
          </div>
          <span className="profile-status"><span aria-hidden="true"></span>Estudante de tecnologia</span>
          <h1>Olá, eu sou o Isac.</h1>
          <p>Estudante com interesse em programação e desenvolvimento web.</p>
          <a className="button button-primary profile-button" href="https://github.com/IsacNeves11" target="_blank" rel="noopener noreferrer">Meu GitHub ↗</a>
        </div>
        <div className="about-copy">
          <span className="section-label">Um pouco sobre mim</span>
          <h2>Aprendendo, criando e evoluindo.</h2>
          <p>Sou estudante e gosto de explorar tecnologia, programação e desenvolvimento web. Estou aprendendo HTML e CSS e usando projetos práticos para melhorar minhas habilidades.</p>
          <p>O Chess Up faz parte dessa jornada: um projeto que conecta meu interesse por xadrez com o que venho aprendendo na criação de páginas web.</p>
          <div className="interest-list">
            <article className="interest-item">
              <span className="interest-icon" aria-hidden="true">&lt;/&gt;</span>
              <div><h3>Programação</h3><p>Construir páginas e aprender novas ferramentas.</p></div>
            </article>
            <article className="interest-item">
              <span className="interest-icon" aria-hidden="true">♞</span>
              <div><h3>Xadrez e tecnologia</h3><p>Combinar raciocínio, estratégia e criatividade.</p></div>
            </article>
          </div>
          <a className="back-link" href="#inicio">← Voltar para a página inicial</a>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;