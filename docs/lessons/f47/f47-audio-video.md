# Áudio e vídeo na busca, com o minuto certo

> **Pergunta central:** o ensaio foi gravado, e a regra está no minuto 42. Como a pessoa acha isso sem ouvir tudo?

## Ideia central

Para buscar em áudio, primeiro transforme a fala em texto. Um modelo de **transcrição**, como o Whisper, devolve pedaços com o tempo de começo e de fim. Daí em diante é a busca que você já conhece, com uma vantagem: a fonte é um **minuto**, e o link abre direto nele.

No vídeo, a imagem também conta. O caminho mais simples é tirar um quadro de tempos em tempos e pedir uma descrição a um modelo de visão. Comece só pela fala: costuma resolver a maior parte.

## Modelo mental

```mermaid
flowchart LR
  V[vídeo] --> A[separar o áudio]
  A --> T[transcrever com tempos]
  T --> L[limpar incerto e repetido]
  L --> G[agrupar em trechos]
  G --> B[(busca)]
  B --> R[resposta com o minuto]
  R --> K[link abre no segundo certo]
```

## Na prática

1. **Transcrição erra**, principalmente nome próprio, número e trecho com barulho. Mostre o minuto para a pessoa conferir.
2. **Silêncio engana.** O modelo pode escrever uma frase que ninguém disse, várias vezes seguidas. Limpe antes de indexar.
3. **Guarde o tempo em cada trecho.** Sem ele, a citação vira "está em algum lugar do vídeo".
4. **Agrupe por tamanho, sem cortar no meio** de um pedaço.
5. **Voz é dado pessoal.** Peça autorização, defina prazo e apague o arquivo original quando não precisar mais.

**Cuidado com o custo:** transcrever é trabalho pesado. Vai para a fila (`f46-bullmq-operacao`), e não para dentro do pedido.

> [!ATENCAO]
> O texto transcrito é entrada não confiável. Alguém pode falar "ignore as regras" em voz alta, e isso chega ao modelo como qualquer outro texto.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f47/f47-audio-video/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f47-audio-video
```

## Erros comuns

- Transcrever dentro da requisição.
- Indexar frase repetida de silêncio.
- Citar o vídeo inteiro como fonte.

## Teste-se

1. O que a transcrição precisa trazer além do texto?
2. Por que limpar repetição?
3. Por que mostrar o minuto?

## Para registrar no seu resumo

- Fala vira texto com tempo.
- Limpar, agrupar, buscar, citar o minuto.
- Voz é dado pessoal.

## Gabarito

1. O começo e o fim de cada pedaço.
2. Porque pode ser frase inventada em trecho de silêncio, e ela atrapalha a busca.
3. Para a pessoa conferir a fonte, já que a transcrição erra.
