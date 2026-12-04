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
- src/components/ContentSections.jsx: desafios de múltipla escolha, histórico pessoal (últimas 50 partidas) e conteúdos de aprendizado.
- src/components/AccountPage.jsx e src/context/AuthContext.jsx: cadastro, login e sessão do aluno.
- src/services/games.js e src/lib/supabase.js: persistência e conexão com Supabase.
- vite.config.js: manifesto, registro do Service Worker e cache da PWA.
- src/components/AboutPage.jsx: tela Sobre mim.
- src/components/SupportPage.jsx: central de ajuda.
- src/components/Footer.jsx: rodapé.

## O que funciona

- Partida local para duas pessoas.
- Modo contra computador com estratégia básica.
- Movimentos legais validados por chess.js.
- Relógios Rápida (10 min), Blitz (5 min) e Bullet (1 min).
- Desfazer jogada, virar tabuleiro, nova partida e exportação PGN.
- Histórico de lances durante a partida e exportação em PGN.
- Cadastro/login de alunos e histórico pessoal de partidas concluídas com Supabase.
- Páginas Início, Sobre mim, Suporte e Minha conta na mesma aplicação React.
- Instalação como PWA, atualização automática e cache dos arquivos estáticos da aplicação.

## Comparação com JavaScript puro

Na versão em JavaScript puro, o código precisa localizar elementos da página e atualizá-los manualmente. Na versão React, as informações da interface ficam em estados e componentes; quando um estado muda, o React atualiza a tela. A divisão em arquivos também facilita reutilizar partes como os cards. Em contrapartida, React exige instalar dependências, executar o Vite e adaptar HTML para JSX. Para publicar, também é necessário gerar a pasta dist com npm run build.

## Limitações atuais

Não há partidas on-line nem modo multijogador pela internet. A partida é local no navegador; quando o aluno está conectado, o resultado final é salvo no histórico da própria conta. Partidas sem login ou não concluídas não são persistidas. O adversário do computador usa uma estratégia simples. A área de desafios oferece perguntas de múltipla escolha com correção e explicação da resposta; ainda não é um sistema de puzzles com tabuleiro, ranking ou pontuação.

## Publicação

O repositório inclui um fluxo do GitHub Actions que instala as dependências, executa npm run build e publica a pasta dist no GitHub Pages. Em Settings > Pages, a origem de publicação precisa estar definida como GitHub Actions.

## Contas e histórico com Supabase

A Chess Up usa Supabase Auth para cadastro/login e PostgreSQL para guardar as partidas concluídas. Cada aluno consulta somente os próprios registros, protegido por Row Level Security (RLS).

### Configuração

1. Crie um projeto no Supabase.
2. No painel, abra **SQL Editor**, crie uma consulta e execute o conteúdo de `supabase/schema.sql`.
3. Em **Authentication > URL Configuration**, configure a URL pública da Chess Up como Site URL e inclua os endereços de desenvolvimento e produção na lista de Redirect URLs.
4. Em **Project Settings > API**, copie a Project URL e a Publishable key.
5. Na Vercel, adicione as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` para Production, Preview e Development.
6. Para desenvolvimento local, copie `.env.example` para `.env.local` e preencha as mesmas duas variáveis.

A Publishable key pode ser usada no navegador quando as tabelas estão protegidas por RLS. Nunca coloque uma Secret key ou senha do banco em variáveis `VITE_*` ou no código do frontend.

### Histórico

As partidas concluídas são salvas com resultado, modo de jogo, movimentos em SAN e PGN. As estatísticas de vitórias/derrotas/empates consideram partidas contra o computador, porque nesse modo o aluno joga com as peças brancas. Partidas de dois jogadores também são salvas, mas não entram nas estatísticas individuais, pois os dois lados usam o mesmo dispositivo.


## Instalar como aplicativo (PWA)

A Chess Up também pode ser instalada no celular ou computador. O Vite Plugin PWA gera o manifesto, registra o Service Worker e mantém os arquivos estáticos da interface disponíveis para abrir a aplicação sem conexão.

- **Android / Chrome:** abra a Chess Up e use o botão **Instalar app** ou o menu do navegador.
- **iPhone / Safari:** toque em **Compartilhar** e escolha **Adicionar à Tela de Início**.
- **Computador / Chrome ou Edge:** use **Instalar Chess Up** no botão de instalação ou no menu do navegador.

O tabuleiro e os arquivos já armazenados podem abrir offline. Login, sincronização de partidas e recursos do Supabase precisam de internet.
