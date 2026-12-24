# Métricas e traces com OpenTelemetry, de TypeScript a Python

> **Pergunta central:** como vejo que o sistema está piorando antes de alguém reclamar, e onde?

## Ideia central

**Métricas** são números agregados, baratos de guardar: quantas requisições, quantos erros, quanto demorou. Elas dizem **que** algo mudou. **Traces** mostram uma requisição por dentro e dizem **onde**. O log conta **o porquê**. Você começa pela métrica, desce para o trace e termina no log.

Para um serviço, quatro sinais bastam no começo: **tráfego**, **erros**, **latência** e **saturação**, que é o quanto falta para encher.

## Modelo mental

```mermaid
flowchart LR
  M["métrica: p95 subiu de 300 ms para 2 s"] --> T["trace: 1,7 s na busca vetorial"]
  T --> L["log: índice ausente depois da migration"]
```

## Na prática

**Latência não tem média útil.** Guarde em **histograma**: faixas com contagem. A partir delas, estima-se o p95, e dá para somar várias instâncias. Não dá para fazer a média de dois p95.

**Cardinalidade:** cada combinação de rótulos vira uma série guardada. `rota` e `status` são poucos valores. `userId` cria uma série por pessoa e estoura custo e memória. Isso vai no trace ou no log, nunca em rótulo de métrica.

**Entre serviços:** o header `traceparent` tem versão, id do trace (32 hexadecimais), id do span pai (16) e um indicador. Quem recebe mantém o id do trace e usa um span novo:

```text
00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
```

Na fila não há header HTTP: ponha o `traceparent` nos dados do job.

> [!DICA]
> As bibliotecas do OpenTelemetry instrumentam HTTP, PostgreSQL e Redis sozinhas. Escreva à mão só os spans do **seu** domínio, como "reranking".

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-metricas-traces/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-metricas-traces
```

## Erros comuns

- Rótulo com id de usuário ou caminho completo.
- Média de latência no painel.
- Perder o trace quando o trabalho passa pela fila.

## Teste-se

1. Qual a diferença entre métrica, trace e log?
2. O que é cardinalidade alta?
3. Como o trace atravessa a fila?

## Para registrar no seu resumo

- Tráfego, erros, latência e saturação.
- Histograma e p95, nunca média.
- `traceparent` no HTTP e no job.

## Gabarito

1. A métrica mostra que algo mudou; o trace, onde; o log, por quê.
2. Rótulos com muitos valores diferentes, que criam séries demais.
3. Levando o `traceparent` junto com os dados do job.
