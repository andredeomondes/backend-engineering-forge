# Observar chamadas de IA: Langfuse e OpenTelemetry

> **Pergunta central:** a resposta demorou 9 segundos e saiu errada. Em qual dos seis passos foi o problema?

## Ideia central

Um log diz "respondeu em 9 s". Um **trace** mostra a árvore: busca 300 ms, reranking 200 ms, modelo 8,4 s. Cada passo é um **span**, com começo, fim e atributos.

O **OpenTelemetry** é o padrão aberto para produzir esses dados em qualquer linguagem. O **Langfuse** é um produto feito para aplicações com LLM: além do tempo, mostra prompt, resposta, tokens, custo e notas de avaliação. Os dois se combinam: o Langfuse aceita dados do OpenTelemetry.

## Modelo mental

```mermaid
flowchart TB
  R["POST /answers · 9,1 s"] --> B["busca · 0,3 s"]
  R --> K["reranking · 0,2 s"]
  R --> M["modelo · 8,4 s · 3.200 tokens · resumo@4"]
  R --> C["conferir citação · 0,01 s"]
```

## Na prática

**O que guardar em cada chamada ao modelo:** nome e versão do modelo, etiqueta do prompt, tokens de entrada, de cache e de saída, custo, motivo do fim, e se foi nova tentativa.

**O que não guardar sem pensar:** o texto completo. Ele pode ter dado pessoal. Mascare antes, limite quem vê e defina um prazo para apagar.

**Contexto que atravessa serviços:** o header `traceparent` leva o id do trace. Quem recebe continua o mesmo trace em vez de começar outro. É assim que TypeScript e Python aparecem na mesma árvore.

**Feche o ciclo:** quando uma pessoa marca a resposta como ruim, a nota vai para o **mesmo trace**. A análise de erros começa filtrando por ela.

> [!DICA]
> Guarde 100% dos traces com erro ou nota ruim e uma amostra dos demais. É ali que está o que você precisa ler.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f35-langfuse-otel/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-langfuse-otel
```

## Erros comuns

- Um span só para a requisição inteira.
- Gravar prompts com dados pessoais.
- Deixar o envio de telemetria derrubar ou atrasar a resposta.

## Teste-se

1. O que é um span?
2. O que o `traceparent` permite?
3. O que o Langfuse acrescenta para LLM?

## Para registrar no seu resumo

- Trace é a árvore; span é o passo.
- Modelo, prompt, tokens e custo em cada chamada.
- Mascarar texto e guardar os erros.

## Gabarito

1. Um passo do trabalho, com início, fim e atributos.
2. Continuar o mesmo trace em outro serviço.
3. Prompt, resposta, tokens, custo e notas no mesmo lugar.
