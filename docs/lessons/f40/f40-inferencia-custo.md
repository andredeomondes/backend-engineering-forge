# Inferência, KV cache, quantização, custo e latência

> **Pergunta central:** por que a primeira palavra demora, e o que muda o preço de uma resposta?

## Ideia central

Gerar uma resposta tem duas fases. No **prefill**, o modelo lê toda a entrada de uma vez: o tempo cresce com o tamanho do prompt e define quanto demora a **primeira** palavra. No **decode**, ele gera um token por vez, e o tempo cresce com o tamanho da **resposta**.

Para não reler tudo a cada token, ele guarda contas intermediárias no **KV cache**. Isso economiza tempo e gasta memória, que cresce com o contexto e com o número de usuários simultâneos.

## Modelo mental

```mermaid
sequenceDiagram
  participant A as App
  participant M as Modelo
  A->>M: prompt de 4.000 tokens
  Note over M: prefill, lê tudo e enche o KV cache
  M-->>A: 1º token (TTFT)
  loop decode
    M-->>A: mais um token
  end
  Note over A,M: total = TTFT + tokens de saída / velocidade
```

## Na prática

| Quer melhorar | Mexa em |
|---|---|
| tempo até a primeira palavra | prompt menor, cache do prefixo, streaming |
| tempo total | resposta mais curta, modelo menor |
| custo | saída menor, cache, lote, modelo menor numa parte |
| memória, no seu servidor | quantização, contexto menor |

**Quantização** guarda os pesos com menos bits. Um modelo de 7 bilhões de parâmetros ocupa cerca de 14 GB com 16 bits e 3,5 GB com 4 bits, fora o cache. Há perda de qualidade, que precisa ser medida na **sua** tarefa.

**Cache de prefixo:** o provedor cobra menos pela parte inicial repetida. Deixe o que é fixo no começo (instruções, exemplos) e o que muda no fim. Uma data no topo estraga o cache de tudo que vem depois.

> [!ATENCAO]
> Rodar o próprio modelo só compensa com uso alto e constante. Uma GPU parada custa o mesmo que uma ocupada.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f40/f40-inferencia-custo/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f40-inferencia-custo
```

## Erros comuns

- Reduzir o prompt para acelerar uma resposta que é longa.
- Pôr a data e a hora no começo do prompt.
- Comparar preço por token sem olhar quantos tokens cada modelo gasta.

## Teste-se

1. O que define o tempo até o primeiro token?
2. Por que o texto fixo vai no começo do prompt?
3. O que a quantização troca?

## Para registrar no seu resumo

- Prefill: entrada. Decode: saída.
- Fixo no começo, variável no fim.
- Medir qualidade antes de trocar modelo ou bits.

## Gabarito

1. O tamanho da entrada, lida no prefill, além da espera na fila.
2. Para aproveitar o cache de prefixo.
3. Menos memória por alguma perda de qualidade, que precisa ser medida.
