# Timeout, retry e falha do provedor de IA

> **Pergunta central:** o que meu sistema faz quando o provedor de IA fica lento, devolve erro ou cai?

## Ideia central

O provedor é uma **dependência externa**: pode demorar, limitar sua taxa (`429`), falhar (`5xx`) ou retornar resposta inválida. Sem política explícita, uma falha dele vira falha sua — travando requisições e acumulando fila. A política tem três peças: **timeout** (quanto espero), **retry** (quando e quantas vezes tento de novo) e **degradação** (o que entrego se não der).

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> Tentando
  Tentando --> Sucesso: resposta dentro do prazo
  Tentando --> Esperando: 429, 5xx ou tempo esgotado
  Esperando --> Tentando: depois do backoff
  Tentando --> Desistiu: 400, 401 ou tentativas esgotadas
  Sucesso --> [*]
  Desistiu --> [*]
```

```text
chamada ─▶ timeout? ─▶ erro transitório (429, 5xx, rede)? ─▶ esperar com backoff + jitter ─▶ tentar de novo (limite)
                      └─ erro permanente (400, 401)? ─▶ NÃO repetir; falhar claro
                                                       └─ esgotou? ─▶ degradar (cache, mensagem, fila)
```

- Retry só para erros **transitórios**. Repetir um `400` ou `401` só gasta tempo.
- **Backoff exponencial com jitter**: esperas crescentes (1s, 2s, 4s…) com um sorteio, para clientes não baterem juntos no provedor.
- Respeite o cabeçalho `retry-after` quando o provedor enviar.
- **Orçamento total**: some tentativas + esperas e limite o conjunto, para a requisição do seu usuário não passar de X segundos.
- Retry de operação com efeito colateral exige **idempotência**; chamar um LLM para gerar texto costuma ser seguro, mas ferramentas que escrevem dados, não.

## Na prática

```ts
async function comRetry<T>(fn: (sinal: AbortSignal) => Promise<T>, tentativas = 3): Promise<T> {
  for (let i = 0; ; i++) {
    const sinal = AbortSignal.timeout(20_000);
    try {
      return await fn(sinal);
    } catch (erro) {
      if (i + 1 >= tentativas || !transitorio(erro)) throw erro;
      const espera = Math.min(8000, 1000 * 2 ** i) * (0.5 + Math.random() / 2);
      await new Promise((r) => setTimeout(r, espera));
    }
  }
}
```

> [!NA PRATICA]
> Registre cada tentativa (motivo, tempo, número). Sem isso, "às vezes a IA falha" fica impossível de diagnosticar.

> [!ATENCAO]
> Retry sem limite durante uma queda do provedor cria uma **tempestade de retentativas** que piora tudo. Tenha teto de tentativas e, em produção, um circuit breaker.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-falha-provedor/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-falha-provedor
```

## Erros comuns

- Sem timeout (a requisição fica pendurada).
- Repetir erros permanentes.
- Backoff sem jitter.
- Não ter plano B: usuário vê erro técnico em vez de uma resposta útil.

## Teste-se

1. Quais erros merecem retry e quais não?
2. Para que serve o jitter?
3. O que a aplicação entrega quando todas as tentativas falham?

## Para registrar no seu resumo

- Timeout + retry limitado + degradação.
- Só erros transitórios; backoff com jitter; respeitar `retry-after`.
- Log de cada tentativa.

## Gabarito

1. Retry para 429, 5xx, timeout e erro de rede. Sem retry para 400 (pedido inválido), 401 e 403: repetir não muda nada.
2. Espalhar as novas tentativas no tempo, para clientes que falharam juntos não voltarem todos no mesmo instante.
3. Um caminho degradado: o fluxo principal continua (o chamado é aberto), sem o resumo, com aviso, e a tarefa fica para depois.
