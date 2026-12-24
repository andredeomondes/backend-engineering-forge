# Chunking: tamanho, sobreposição e metadados

> **Pergunta central:** em que pedaços divido um guia para que a busca ache o trecho certo e ele faça sentido sozinho?

## Ideia central

Um vetor resume um texto inteiro. Se o trecho fala de cinco assuntos, o vetor vira uma média de todos e não se parece com nenhuma pergunta. Se for curto demais, falta contexto para responder.

O melhor corte segue a **estrutura** do documento: seção, parágrafo, item de lista. Tamanho fixo é o plano B. E cada trecho leva **metadados**: de qual guia veio, em que seção, em que posição e quem pode ver.

## Modelo mental

```mermaid
flowchart TB
  G[Guia] --> S1["## Prazo de reembolso"]
  G --> S2["## Quem aprova"]
  S1 --> T1["trecho 1 · Reembolso › Prazo"]
  S2 --> T2["trecho 2 · Reembolso › Quem aprova"]
  S2 --> T3["trecho 3 · mesma seção, com sobreposição"]
```

## Na prática

| Decisão | Ponto de partida | Como decidir de verdade |
|---|---|---|
| tamanho | 200 a 500 tokens | medir recall@5 com 3 tamanhos |
| sobreposição | 10% a 20% | aumente se a resposta fica na divisa |
| corte | por título e parágrafo | tamanho fixo só para texto sem estrutura |

1. Ponha o **caminho dos títulos** no começo do trecho. "O prazo é de 15 dias" sozinho não diz de quê; "Reembolso › Prazo: 15 dias" diz.
2. Não corte tabela nem bloco de código no meio.
3. Guarde a posição, para poder mostrar o trecho vizinho.
4. Mudou o tamanho? Mude a versão do processo e reindexe.

> [!DICA]
> Leia 20 trechos ao acaso. Se você não entende um deles sem abrir o guia, o modelo também não vai entender.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-chunking/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-chunking
```

## Erros comuns

- Escolher o tamanho por um tutorial e nunca medir.
- Perder o título da seção.
- Sobreposição enorme: os 5 resultados viram o mesmo parágrafo.

## Teste-se

1. Por que um trecho grande demais atrapalha a busca?
2. Para que serve a sobreposição?
3. Por que incluir o caminho dos títulos?

## Para registrar no seu resumo

- Cortar pela estrutura; tamanho fixo é plano B.
- Título, posição e permissão em cada trecho.
- Escolher o tamanho medindo.

## Gabarito

1. O vetor mistura vários assuntos e não se parece com nenhuma pergunta.
2. Para não perder uma informação que ficou na divisa de dois trechos.
3. Para o trecho fazer sentido sozinho.
