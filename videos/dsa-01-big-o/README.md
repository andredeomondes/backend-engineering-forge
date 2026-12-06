# Episódio 01 · Se a entrada dobra, o trabalho dobra?

## Versão da busca binária

[Roteiro de Busca Binária](./roteiro-busca-binaria.md) e [descrição com os capítulos reais e créditos](./descricao-busca-binaria-youtube.md). Além de Silence e Cyberpunk, baixe [Talk — Beave](https://ncs.io/Talk) na versão instrumental e salve em `out/ncs/talk-instrumental.mp3`. Rode `python audio.py --binary --keep-timing`, `npm run render:busca-binaria` e `npm run master:busca-binaria`. O MP4 com o quadro e a mixagem sai em `out/dsa-no-quadro-busca-binaria-quadro.mp4`.

Piloto de DSA em português, com teoria, uma demonstração em JavaScript e um exercício sobre Big O. O visual segue o grafite e o amarelo do portfólio, com Geist nos títulos, JetBrains Mono nos trechos de terminal e traços de giz nos gráficos. A legenda tem fundo amarelo e destaca em laranja a palavra falada. A voz é sintética, em português do Brasil. Cada vinheta tem uma fala curta e uma subida na música. O FFmpeg abaixa a trilha durante as explicações.

## Material da aula

- [Exercício de Big O e arrays](../../exercises/12-dsa-algorithms/session-01-big-o-arrays/README.md)
- [Exercício no GitHub](https://github.com/andredeomondes/backend-engineering-forge/blob/master/exercises/12-dsa-algorithms/session-01-big-o-arrays/README.md)
- [Big O básico no site](https://andredeomondes.dev/posts/27-javascript-big-o)
- [Demonstração de contagem de operações](./comparar.mjs)
- [Roteiro de narração](./src/roteiro.json)

Rode `node videos/dsa-01-big-o/comparar.mjs` a partir da raiz para reproduzir a tabela do vídeo. No Forge, o exercício de fixação abre com `cd /unidade/dsa/dsa-01/findMax`. Use `ide` para escrever a tentativa e `test` para rodar os casos. Na linha de comando, `npm run test:dsa` roda a suíte inteira dessa unidade.

## Capítulos do piloto

```text
00:00 Os pedidos da padaria
00:23 Capítulo 1 · O tamanho do problema
02:07 Capítulo 2 · Do quadro ao código
03:16 Onde aplicar no backend
03:36 Tempo, memória e medição
04:16 Capítulo 3 · Agora é com você
05:03 Conclusão
```

## Editar e renderizar

Dentro desta pasta, execute `npm ci`. Para preparar o áudio, baixe as duas faixas nas páginas oficiais e coloque `Silence` (versão instrumental) em `out/ncs/silence-instrumental.mp3` e `Cyberpunk` em `out/ncs/cyberpunk.mp3`. Com `edge-tts` para Python e FFmpeg no PATH, rode `python audio.py` e depois `npm run studio`. O roteiro está em `src/roteiro.json`. Use `python audio.py --keep-timing` para atualizar a mixagem e preservar as marcações de um render já aprovado.

`AberturaDSA` isola cinco segundos da vinheta geral e `CapituloDSA` mostra a primeira vinheta de capítulo. Use `BigO` para editar o episódio inteiro.

Rode `npm run render` e depois `npm run master` para criar `out/dsa-01-big-o.mp4`. A edição alterna dois quadros por desenho no MP4 de 24 fps, com cadência de quadro a quadro. O arquivo `public/legendas.pt-BR.srt` pode ser carregado como faixa de legenda no YouTube. O MP4 também tem legendas visíveis.

## Plano de abertura no OpenHiggsfield

Trecho opcional de 6 segundos para substituir somente o fundo da abertura. Proporção 16:9. Um terminal CRT grafite em um ambiente escuro, grade quase invisível e cursor amarelo discreto. A câmera aproxima devagar e termina diante da tela. Um traço de giz liga dois blocos abstratos. Manter o centro e o lado esquerdo livres para o título de Remotion. Gerar sem texto, sem voz e sem logotipo. O título, as legendas e o gráfico vêm da montagem local.

## Trilha da série

Escolha faixas reais da NCS para cada episódio e coloque o crédito oficial de cada uma na descrição. Neste vídeo, [Silence — Extra Terra & N3b, versão instrumental](https://ncs.io/en_silence) acompanha a abertura e a teoria. [Cyberpunk — Max Brhon](https://ncs.io/cyberpunk) entra na vinheta do capítulo de prática e segue até a conclusão. A música sobe nas vinhetas e recua durante a explicação. Os arquivos de música ficam locais, fora do Git.

[Descrição e créditos para o YouTube](./descricao-youtube.txt)
