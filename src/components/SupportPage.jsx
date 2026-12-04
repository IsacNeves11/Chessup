const topics = [
  { title: "Navegação", questions: [
    ["Como encontro cada área do Chess Up?", ["Abra a página inicial pelo link Início.", "No menu superior, selecione Jogar, Desafios, Partidas ou Aprender.", "A página rola até a seção escolhida. Você também pode usar os links de destaque da página inicial."]],
    ["Como abro e fecho o menu no celular?", ["Na parte superior da página, toque no ícone com três linhas.", "Toque no nome da área que deseja consultar.", "Para fechar o menu, toque novamente no ícone ou na área escurecida ao lado do menu."]],
    ["Onde encontro esta página de suporte?", ["Abra o menu de navegação.", "Selecione Suporte.", "Escolha a pergunta relacionada à área que deseja conhecer."]]
  ]},
  { title: "Jogar e tabuleiro", questions: [
    ["Como vejo o tabuleiro de xadrez?", ["No menu superior, selecione Jogar.", "Na página inicial, você também pode clicar em Ver tabuleiro.", "A área de jogo apresenta o tabuleiro, os jogadores e o histórico da partida."]],
    ["Como começo uma partida?", ["Na área Jogar, escolha Rápida (10 minutos), Blitz (5 minutos) ou Bullet (1 minuto).", "Em Formato de partida, escolha Dois jogadores ou Contra computador.", "Selecione uma peça branca e depois uma das casas destacadas para fazer a primeira jogada.", "O relógio começa a contar depois da primeira jogada."]],
    ["Como movo uma peça no tabuleiro?", ["Clique em uma peça da sua cor. As casas destacadas mostram os destinos legais.", "Clique em uma casa destacada para realizar o movimento.", "O Chess Up impede jogadas que não seguem as regras do xadrez.", "Quando um peão chega à última fileira, ele é promovido automaticamente a dama."]],
    ["Os controles da partida funcionam?", ["Desfazer jogada volta um lance. No modo contra computador, desfaz também a resposta do computador.", "Virar tabuleiro troca a orientação das peças e coordenadas.", "Exportar PGN baixa um arquivo da partida.", "Nova partida reinicia o tabuleiro e os relógios."]],
    ["Como jogo contra o computador?", ["No painel Formato de partida, selecione Contra computador.", "Você joga com as peças brancas e o computador com as pretas.", "O adversário usa uma estratégia básica e não tem níveis de dificuldade nesta versão."]]
  ]},
  { title: "Desafios", questions: [
    ["Como respondo aos desafios de xadrez?", ["No menu superior, selecione Desafios ou clique em Conhecer desafios.", "Escolha uma alternativa no cartão que deseja responder.", "Clique em Conferir resposta para ver se acertou e ler a explicação.", "Quando errar, escolha Tentar novamente para responder outra vez."]]
  ]},
  { title: "Partidas", questions: [
    ["Como consulto o histórico de partidas?", ["Entre ou crie uma conta na área Minha conta.", "Conclua uma partida enquanto estiver conectado para que ela seja salva automaticamente.", "No menu superior, selecione Partidas para consultar seus últimos 50 jogos e abrir a notação PGN.", "As estatísticas de vitórias, derrotas e empates consideram apenas partidas contra o computador. Partidas entre duas pessoas também aparecem na lista, mas não entram nesses números.", "Partidas não concluídas e partidas realizadas sem login não são salvas na conta."]]
  ]},
  { title: "Aprender", questions: [
    ["Onde vejo como as peças se movimentam?", ["No menu superior, selecione Aprender.", "Consulte os cartões de Rei, Dama, Torre, Bispo, Cavalo e Peão.", "Cada cartão apresenta um resumo introdutório do movimento da peça."]]
  ]},
  { title: "Conta do aluno", questions: [
    ["Como crio minha conta?", ["No menu superior, selecione Entrar.", "Na tela da conta, escolha Criar conta.", "Informe seu nome, e-mail e uma senha com pelo menos 6 caracteres.", "Se a confirmação de e-mail estiver ativada, abra a mensagem enviada pelo Supabase e confirme o endereço antes de entrar."]],
    ["Como entro ou saio da minha conta?", ["Abra Entrar no menu superior.", "Na aba Entrar, informe o e-mail e a senha cadastrados.", "Para sair, abra Minha conta e clique em Sair da conta."]],
    ["Como minhas partidas são guardadas?", ["Entre na Chess Up antes de jogar.", "Quando uma partida terminar, ela será salva automaticamente no seu histórico pessoal.", "Abra Partidas para consultar suas últimas 50 partidas.", "O login e a sincronização precisam de internet."]]
  ]},
  { title: "Instalação do aplicativo", questions: [
    ["Como instalo a Chess Up no celular ou computador?", ["Abra a Chess Up em um navegador compatível.", "No Chrome ou Edge, use o botão Instalar app ou a opção de instalação do menu do navegador.", "No iPhone ou iPad, abra pelo Safari, toque em Compartilhar e escolha Adicionar à Tela de Início.", "Depois de instalada, a Chess Up pode ser aberta pela tela inicial do aparelho ou pelo menu de aplicativos.", "A interface já armazenada pode abrir sem internet; login e sincronização exigem conexão."]]
  ]},
  { title: "Sobre mim", questions: [
    ["Como conheço o responsável pelo projeto?", ["Abra o menu de navegação.", "Selecione Sobre mim.", "A página apresenta o perfil, interesses e link do desenvolvedor.", "Para voltar ao projeto, selecione Início."]]
  ]}
];

function SupportPage() {
  return (
    <main className="support-page container">
      <section className="support-intro">
        <span className="section-label">Central de ajuda</span>
        <h1>Como usar o Chess Up</h1>
        <p>Encontre orientações para navegar pelas áreas da plataforma. Escolha uma pergunta para abrir o passo a passo.</p>
        <p className="support-notice"><strong>Importante:</strong> o tabuleiro permite partidas locais com movimentos legais, relógio, histórico de lances e exportação PGN. O computador usa uma estratégia básica e os cartões de desafios são demonstrativos. Partidas concluídas são salvas no histórico da conta quando o jogador está conectado; partidas sem login ou não concluídas não ficam registradas.</p>
      </section>
      {topics.map((topic) => (
        <section className="support-topic" key={topic.title}>
          <h2>{topic.title}</h2>
          {topic.questions.map(([question, steps]) => (
            <details className="support-faq" key={question}>
              <summary>{question}</summary>
              <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </details>
          ))}
        </section>
      ))}
      <p className="support-back"><a className="button button-primary" href="#inicio">Voltar para o Chess Up</a></p>
    </main>
  );
}

export default SupportPage;