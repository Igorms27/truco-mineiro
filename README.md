# Truco mineiro

Truco mineiro no navegador, pra 2 ou 4 pessoas, com robôs nas cadeiras vazias. Sem login e sem servidor próprio.

**Jogar:** https://igorms27.github.io/truco-mineiro/

> © 2026 Igor (Igorms27). Todos os direitos reservados. Pode jogar e compartilhar o link; copiar, modificar ou publicar em outro lugar, só com autorização. Veja [LICENSE.txt](LICENSE.txt).

1. Põe o nome e clica em **Criar mesa pra galera**.
2. Clica em **Copiar link** e manda pros amigos.
3. Cada um escolhe a cadeira. Quem senta de frente é parceiro.

A partida roda no navegador de quem criou a mesa. Se essa pessoa sair ou cair, outra da mesa assume em uns 15 segundos.

## Instalar como app

O jogo instala no celular e no computador, e abre em tela própria, sem a barra do navegador.

- **Android e computador (Chrome ou Edge):** abre o link e clica em **Instalar o app**, na primeira tela.
- **iPhone e iPad:** abre no Safari, toca em **Compartilhar** e em **Adicionar à Tela de Início**.

O app se atualiza sozinho junto com o site: ele busca a versão publicada toda vez que abre. Se sair versão nova com o app aberto, ele troca na primeira tela, nunca no meio da partida. Sem internet, abre com a última versão baixada e dá pra jogar só no aparelho.

## Regras da mesa

- Baralho vazio (28 cartas) por padrão, com opção de baralho cheio.
- Três e meio: uma carta só, ganha de qualquer 3 e perde das manilhas.
- Manilhas: 4♣ (zap), 7♥ (copas), A♠ (espadilha) e 7♦ (pica-fumo).
- A mão vale 1. Truco vale 3, depois 6, 9 e 12. O jogo vai até 12.
- No truco, a dupla responde junta: um fala e o parceiro confirma. O outro time não vê a conversa.
- Canga: as cartas vão viradas pra mesa, a mais forte embaixo, e quem cangou revela primeiro.
- Mão decidida acaba na hora: se, pelas cartas que todo mundo já viu, ninguém mais consegue virar, a rodada fecha sem esperar os outros jogarem.
- Cada um tem 1 minuto pra escolher. Se zerar, o jogo escolhe pela pessoa.
- Plateia: quem entra com a mesa cheia assiste, fecha dupla com outra pessoa e entra no lugar da dupla que perder. Sem dupla fechada, cada um escolhe se entra sozinho e no lugar de qual dos dois que perderam.
- Farra da plateia: quem assiste joga tomate, ovo, chinelo ou flor em quem tá na mesa ou na plateia, e tem três joguinhos. Todo mundo vê, e nada disso mexe na partida.
  - Palpite: quem leva a mão? Acertou, ganha os tentos dela. Fecha no fim da primeira rodada.
  - Queda de braço: desafia alguém da plateia, valendo 3 pontos, ou treina com o robô.
  - Pega a galinha: 15 segundos, com recorde da mesa.
- Pegando fogo: dupla que ganha 2 partidas seguidas fica com fogo em volta da foto, até perder.
- Revanche: sem ninguém de próxima, um de cada dupla precisa aceitar.
- Família real (três figuras quaisquer: rei, dama ou valete): antes da primeira carta, pode mostrar pra todos e trocar as três, quantas vezes cair. Na mão de onze, só a dupla que não está com 11 pode trocar.
- Se quem criou a mesa sair, fechar a aba ou cair, ela passa sozinha pra outra pessoa que ficou, e a mão continua da mesma jogada. Se a pessoa voltar, senta na mesma cadeira. Com menos de duas pessoas além do dono, o placar fica e a mão é dada de novo.
- Mão de onze: a dupla vê as cartas do parceiro, um diz se joga e o outro confirma.
- Mão de ferro (11 a 11): tudo no escuro, escolhendo na sorte. No fim, aparecem as cartas de todo mundo.

## Código

Tudo está em `index.html`: regras, desenhos e tela. `manifest.webmanifest` e `sw.js` fazem o jogo instalar como app; não precisa mexer neles pra publicar versão nova. A conexão entre os jogadores usa [PeerJS](https://peerjs.com).

## Segurança das cartas

- Cada convidado recebe só as próprias cartas. As dos outros chegam como quantidade.
- Pra mesa sobreviver se o dono cair, os outros guardam uma cópia com nomes e placar, e a mão em andamento trancada (AES-GCM) com a chave dividida (Shamir, dois pedaços abrem). Uma pessoa sozinha não consegue abrir; duas combinadas e mexendo no código, sim. Cada um só entrega o seu pedaço pra quem assumiu a mesa.
- Quem entra no lugar de um robô no meio da mão só recebe cartas na mão seguinte.
- As cartas são sorteadas com o gerador seguro do navegador.
- **Limite conhecido:** o navegador de quem cria a mesa dá as cartas, então essa pessoa, com conhecimento técnico, ainda consegue ver todas. Só um servidor resolve isso.
- `peerjs.min.js` é o PeerJS 1.5.5, licença em `peerjs.LICENSE.txt`.

- `zap3d.js` é a cena do zap, gerada de `src/zap3d.js` com [three.js](https://threejs.org), licença MIT em `three.LICENSE.txt`. O comando pra gerar está no começo do arquivo.

Sons de carta e de batida: [Kenney](https://kenney.nl), licença CC0. Passarinhos e vaca: [OpenGameArt](https://opengameart.org), licença CC0. A música é uma toada de violão composta e gerada no próprio jogo. O volume dos sons e o da música ficam no menu.

## Direitos autorais

O jogo é de Igor (Igorms27). As partes feitas por outras pessoas (PeerJS, three.js, sons e fontes) seguem as próprias licenças, listadas em [LICENSE.txt](LICENSE.txt).
