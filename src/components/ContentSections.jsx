import FeatureCard from "./FeatureCard.jsx";

const challenges = [
  { icon: "♛", iconClass: "icon-blue", level: "Iniciante", title: "Mate em um lance", description: "Identificar um movimento que deixaria o rei adversário sem saída.", linkText: "Desafio ilustrativo" },
  { icon: "♞", iconClass: "icon-green", level: "Intermediário", title: "Garfo de cavalo", description: "Aprender como um cavalo pode ameaçar duas peças ao mesmo tempo.", linkText: "Desafio ilustrativo" },
  { icon: "♜", iconClass: "icon-gold", level: "Estratégia", title: "Proteja suas peças", description: "Observar ameaças e pensar em um plano antes de fazer uma jogada.", linkText: "Desafio ilustrativo" }
];

const exampleGames = [
  { title: "Vitória das brancas", subtitle: "Exemplo · Rápida · Jogador 1 x Jogador 2", reason: "Xeque-mate · Resultado 1-0", moves: "34 lances" },
  { title: "Empate", subtitle: "Exemplo · Blitz · Jogador 1 x Jogador 2", reason: "Empate demonstrativo · Resultado ½-½", moves: "41 lances" },
  { title: "Vitória das pretas", subtitle: "Exemplo · Bullet · Jogador 1 x Jogador 2", reason: "Exemplo de resultado · Resultado 0-1", moves: "22 lances" }
];

const pieces = [
  { icon: "♔", iconClass: "icon-blue", title: "Rei", description: "Move-se uma casa em qualquer direção. Não pode ficar em xeque." },
  { icon: "♕", iconClass: "icon-green", title: "Dama", description: "Move-se na horizontal, vertical ou diagonal, sem saltar peças." },
  { icon: "♖", iconClass: "icon-gold", title: "Torre", description: "Move-se em linha reta na horizontal ou vertical." },
  { icon: "♗", iconClass: "icon-blue", title: "Bispo", description: "Move-se pelas diagonais do tabuleiro." },
  { icon: "♘", iconClass: "icon-green", title: "Cavalo", description: "Move-se em formato de L e pode saltar sobre outras peças." },
  { icon: "♙", iconClass: "icon-gold", title: "Peão", description: "Avança para frente e captura na diagonal." }
];

export function ChallengesSection() {
  return (
    <section className="content-section container" id="problemas">
      <div className="section-heading">
        <span className="section-label">Treine seu raciocínio</span>
        <h2>Desafios de xadrez</h2>
        <p>Exemplos de desafios que poderão fazer parte da plataforma.</p>
      </div>
      <div className="feature-grid">
        {challenges.map((challenge) => <FeatureCard key={challenge.title} {...challenge} />)}
      </div>
    </section>
  );
}

export function HistorySection() {
  return (
    <section className="content-section container" id="partidas">
      <div className="section-heading">
        <span className="section-label">Partidas</span>
        <h2>Exemplo de histórico</h2>
        <p>Modelo visual de como os resultados poderão aparecer futuramente.</p>
      </div>
      <article className="panel history-panel">
        <div className="history-header"><h3>Partidas recentes</h3><span className="difficulty">Dados de demonstração</span></div>
        <ol className="history-list">
          {exampleGames.map((item) => (
            <li className="history-item" key={item.title}>
              <div className="history-item-main">
                <strong>{item.title}</strong><p>{item.subtitle}</p><span className="history-reason">{item.reason}</span>
              </div>
              <span className="history-move-count">{item.moves}</span>
            </li>
          ))}
        </ol>
      </article>
    </section>
  );
}

export function LearningSection() {
  return (
    <section className="content-section container" id="aprendizado">
      <div className="section-heading">
        <span className="section-label">Aprenda no seu ritmo</span>
        <h2>Como as peças se movimentam</h2>
        <p>Resumo introdutório das peças do xadrez.</p>
      </div>
      <div className="learning-grid">
        {pieces.map((piece) => (
          <article className="feature-card" key={piece.title}>
            <div className={"feature-icon " + piece.iconClass} aria-hidden="true">{piece.icon}</div>
            <h3>{piece.title}</h3><p>{piece.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}