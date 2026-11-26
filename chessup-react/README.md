# Chess Up — versão React

Esta é a segunda versão do Chess Up, criada com React e Vite para a atividade de migração. A versão original continua na raiz do repositório e não foi modificada.

## Tecnologias

- React e JSX para construir a interface por componentes.
- Vite para executar o ambiente de desenvolvimento e gerar a versão de produção.
- chess.js 1.4.0 para validar movimentos, xeque, xeque-mate, empates e histórico.
- CSS original do Chess Up, reaproveitado para manter a identidade visual.

## Executar localmente

Abra o terminal nesta pasta, chamada chessup-react, e execute:

~~~bash
npm install
npm run dev
~~~

Abra o endereço local informado pelo Vite.

Para verificar a versão de produção:

~~~bash
npm run build
npm run preview
~~~

O comando de build gera a pasta dist.

## Organização

- src/App.jsx: monta a página principal e fornece os dados das listas.
- src/components/Header.jsx: cabeçalho e navegação.
- src/components/Hero.jsx: apresentação inicial.
- src/components/FeatureCard.jsx: card reutilizável, alimentado por props.
- src/components/GameBoard.jsx: tabuleiro visual, que recebe estado e eventos por props.
- src/components/GameSection.jsx: estado da partida, relógios, histórico, controles e modo contra computador.
- src/components/ContentSections.jsx: desafios, histórico de demonstração e peças de xadrez.
- src/components/Footer.jsx: rodapé.

## Interações e estado

O tabuleiro usa useState para atualizar a interface React quando uma peça é selecionada, uma jogada é realizada, o relógio muda ou um controle é acionado. A instância de chess.js continua responsável pelas regras do xadrez. O projeto preserva partida local para duas pessoas, modo contra computador básico, relógios Rápida/Blitz/Bullet, desfazer, virar tabuleiro e exportar PGN.

## Comparação com JavaScript puro

Na versão em JavaScript puro, o código precisa localizar elementos da página e atualizá-los manualmente. Na versão React, os dados e as interações ficam em estados e componentes; quando o estado muda, o React atualiza a interface. A divisão em arquivos facilita encontrar e reutilizar cada parte. Em contrapartida, a versão React exige instalar dependências, executar o Vite e adaptar o HTML para JSX. O projeto também passa a ter uma etapa de build antes da publicação.

## Limitações mantidas

As partidas continuam locais, sem contas, partidas on-line ou salvamento permanente. O adversário do computador continua usando uma estratégia simples. Os desafios e os cartões do histórico geral são demonstrativos.