# Chess Up

O Chess Up é um site responsivo para aprender e praticar xadrez. Esta versão utiliza React e Vite em toda a interface. O tabuleiro usa chess.js para validar os movimentos.

## Tecnologias

- React e JSX: interface dividida em componentes reutilizáveis.
- Vite: ambiente de desenvolvimento e geração da versão de produção.
- chess.js 1.4.0: regras, movimentos legais, xeque, xeque-mate, empates e PGN.
- CSS3: identidade visual e layout responsivo do Chess Up.

## Executar no computador

Instale uma versão compatível do Node.js (20.19+ ou 22.12+), abra um terminal nesta pasta e execute:

~~~bash
npm install
npm run dev
~~~

Abra o endereço local informado pelo Vite.

Para conferir a versão de produção:

~~~bash
npm run build
npm run preview
~~~

O build gera a pasta dist. É o conteúdo de dist que deve ser publicado.

## Organização

- src/App.jsx: controla qual tela React será exibida e monta a página inicial.
- src/components/Header.jsx: menu e navegação.
- src/components/Hero.jsx: apresentação do projeto.
- src/components/FeatureCard.jsx: card reaproveitável com props.
- src/components/GameBoard.jsx: tabuleiro visual e seleção de casas.
- src/components/GameSection.jsx: lógica da partida, relógios e controles.
- src/components/ContentSections.jsx: desafios, histórico ilustrativo e aprendizado.
- src/components/AboutPage.jsx: tela Sobre mim.
- src/components/SupportPage.jsx: central de ajuda.
- src/components/Footer.jsx: rodapé.

## O que funciona

- Partida local para duas pessoas.
- Modo contra computador com estratégia básica.
- Movimentos legais validados por chess.js.
- Relógios Rápida (10 min), Blitz (5 min) e Bullet (1 min).
- Desfazer jogada, virar tabuleiro, nova partida e exportação PGN.
- Histórico da partida em andamento.
- Páginas Início, Sobre mim e Suporte na mesma aplicação React.

## Comparação com JavaScript puro

Na versão em JavaScript puro, o código precisa localizar elementos da página e atualizá-los manualmente. Na versão React, as informações da interface ficam em estados e componentes; quando um estado muda, o React atualiza a tela. A divisão em arquivos também facilita reutilizar partes como os cards. Em contrapartida, React exige instalar dependências, executar o Vite e adaptar HTML para JSX. Para publicar, também é necessário gerar a pasta dist com npm run build.

## Limitações atuais

As partidas são locais e não são salvas em uma conta ou servidor. Não há partidas on-line. O adversário do computador usa uma estratégia simples. Os desafios e o histórico geral são exemplos demonstrativos, sem avaliação de respostas ou estatísticas pessoais.

## Publicação

O repositório inclui um fluxo do GitHub Actions que instala as dependências, executa npm run build e publica a pasta dist no GitHub Pages. Em Settings > Pages, a origem de publicação precisa estar definida como GitHub Actions.