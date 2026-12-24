# Medir custo, tokens e latência de um LLM, com prompt caching

> **Pergunta central:** quanto cada chamada custa e demora — e como sei isso em vez de adivinhar?

## Ideia central

Chamar um LLM é como chamar um banco de dados caro e lento: você só controla o que **mede**. Cada resposta traz o **uso de tokens** (entrada e saída); o preço vem da tabela do provedor multiplicada por esses números. A latência tem duas partes: o tempo até o **primeiro token** (processar o prompt) e o tempo de **geração** (um token por vez). **Prompt caching** reaproveita o processamento de um trecho inicial repetido, reduzindo as duas coisas para esse trecho.

## Modelo mental

```mermaid
flowchart LR
  E[Entrada nova] -->|preço cheio| C[Custo da chamada]
  H[Entrada em cache] -->|preço menor| C
  S[Saída gerada] -->|preço mais alto| C
  C --> M["custo por resposta útil, e não só por chamada"]
```

```text
custo = (tokens_entrada × preço_entrada) + (tokens_saída × preço_saída)
latência ≈ tempo_até_1º_token  +  tokens_saída × tempo_por_token
```

- Saída costuma custar mais por token que entrada, e demora mais.
- **Cache**: parte repetida do prompt (instruções, documentos) lida do cache custa menos e responde mais rápido que reprocessada. Há uma regra de tamanho mínimo e de validade do cache definida pelo provedor.
- Não use preços fixos de memória: **consulte a tabela atual** do provedor.

## Na prática

Meça por chamada e registre:

```ts
const t0 = performance.now();
const resposta = await chamarModelo(prompt);
const ms = Math.round(performance.now() - t0);

console.log({
  ms,
  entrada: resposta.usage.input_tokens,
  saida: resposta.usage.output_tokens,
  // campos de cache aparecem em usage quando o caching está ativo
});
```

Para ver o efeito do cache, faça a **mesma** chamada duas vezes com um prefixo longo marcado como cacheável e compare tokens lidos do cache e tempo.

> [!NA PRATICA]
> Guarde `{modelo, tokens, ms, custoEstimado}` por chamada. Sem isso você descobre o gasto só na fatura.

> [!DICA]
> Reduza custo antes de otimizar o modelo: encurte o prompt, limite `max_tokens`, reaproveite prefixo com cache e use um modelo menor onde a tarefa permite.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-llm-custo-latencia/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-llm-custo-latencia
```

## Erros comuns

- Estimar custo por número de caracteres.
- Esquecer que o histórico inteiro vai de novo a cada turno.
- Colocar dado variável no início do prompt e destruir o cache.
- Não limitar `max_tokens` e deixar a saída crescer sem teto.

## Teste-se

1. Quais são as duas parcelas da latência?
2. Por que o início do prompt deve ser o conteúdo estável?
3. O que você registraria por chamada para controlar gasto?

## Para registrar no seu resumo

- Custo = tokens × preço; meça via `usage`.
- Latência = 1º token + geração.
- Cache só ajuda com prefixo idêntico e estável.

## Gabarito

1. O tempo até o primeiro token (processar o prompt) e o tempo de geração (proporcional ao tamanho da resposta).
2. Para aproveitar o cache de prompt: o provedor reaproveita o prefixo igual e cobra menos e responde mais rápido.
3. Modelo, tokens de entrada, de saída e em cache, custo calculado, latência, usuário ou funcionalidade e resultado.
