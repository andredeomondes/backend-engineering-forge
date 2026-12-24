# LLM por dentro: transformers, atenção, tokenização e KV cache

> **Pergunta central:** o que de fato acontece entre eu enviar um texto e receber a resposta de um modelo de linguagem?

## Ideia central

Um LLM é uma função que, dado um trecho de texto, **estima a probabilidade do próximo pedaço**. Ele gera a resposta repetindo isso: escolhe um pedaço, acrescenta ao contexto, estima o próximo, e assim por diante. Não "consulta fatos" nem "pensa" em bloco: produz **um token por vez**, condicionado a tudo que veio antes.

Entender as peças explica custo, latência e limites que você sentirá ao integrar um modelo ao backend.

## Modelo mental

```mermaid
flowchart LR
  T[Texto] --> K[Tokens]
  K --> E[Vetores]
  E --> A["Camadas de atenção: cada token olha os anteriores"]
  A --> P[Probabilidade do próximo token]
  P --> S[Escolhe um e repete]
  S --> K
```

```text
texto ──tokenizar──▶ [ids] ──embeddings──▶ camadas de transformer (atenção + MLP)
                                              │
                                     distribuição do próximo token
                                              │ amostragem (temperature…)
                                              ▼
                                       token ──volta para o contexto──┐
                                              ▲───────────────────────┘
```

- **Tokenização**: o texto vira *tokens* (pedaços de palavra, símbolos). Cobrança, limite de contexto e velocidade são medidos em tokens, não em caracteres. Português costuma gastar mais tokens por palavra que inglês.
- **Embeddings**: cada token vira um vetor de números que carrega significado.
- **Atenção**: em cada camada, cada token "olha" para os anteriores e decide quanto cada um importa. É o que permite ligar "ela" ao substantivo certo, mesmo distante.
- **Transformer**: pilha de camadas de atenção + redes densas. Escalar isso (dados, parâmetros, treino) é o que dá capacidade.
- **KV cache**: ao gerar, as chaves e valores da atenção dos tokens já processados são **guardados** para não recalcular tudo a cada novo token. Acelera a geração e é a base do *prompt caching* dos provedores.
- **Janela de contexto**: o máximo de tokens (entrada + saída) que o modelo enxerga de uma vez.

## Na prática

- **Custo e latência crescem com tokens.** Prompt grande = mais caro e mais lento para começar. Resposta longa = mais tempo, pois sai um token por vez.
- **Temperatura** controla o sorteio do próximo token: baixa = mais previsível; alta = mais variada. Mesmo com temperatura 0, não assuma determinismo perfeito.
- O modelo **não tem memória** entre chamadas. A "conversa" é você reenviando o histórico a cada requisição.

> [!ATENCAO]
> Um LLM pode produzir texto fluente e **errado** (alucinação). Fluência não é verdade. Valide o que importa com código, fontes ou testes.

> [!DICA]
> Ponha o conteúdo estável (instruções longas, documentos) no **início** do prompt e o variável no fim: favorece reaproveitamento por cache.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-llm-por-dentro/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-llm-por-dentro
```

## Erros comuns

- Achar que o modelo "lembra" de chamadas anteriores.
- Medir tamanho em caracteres em vez de tokens.
- Confiar na saída sem validação.
- Mandar contexto enorme sem necessidade, pagando por isso a cada chamada.

## Teste-se

1. Por que a resposta de um LLM aparece token a token?
2. O que o KV cache evita recalcular?
3. Por que a janela de contexto limita entrada **e** saída?

## Para registrar no seu resumo

- LLM prevê o próximo token, repetidamente.
- Tudo é medido em tokens: custo, latência, limite.
- Sem memória própria; contexto é reenviado; saída precisa de validação.

## Gabarito

1. Porque o modelo gera um token por vez, cada um dependendo dos anteriores; o streaming só repassa cada token assim que sai.
2. Recalcular a atenção dos tokens anteriores a cada novo token; ele guarda esses cálculos e só processa o token novo.
3. Porque a janela é um limite total de tokens; o que entra no prompt ocupa o espaço que sobraria para a resposta.
