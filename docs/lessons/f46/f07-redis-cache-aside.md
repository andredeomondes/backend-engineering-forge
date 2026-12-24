# Cache-aside com Redis e TTL

> **Pergunta central:** como evito ir ao banco para responder a mesma leitura mil vezes, sem mostrar dado velho?

## Ideia central

**Cache-aside** (ou *lazy loading*): a aplicação procura primeiro no cache. Se achar (*hit*), responde. Se não achar (*miss*), lê do banco, guarda no cache com um **TTL** (tempo de vida) e responde. Quando o dado muda, a aplicação **invalida** a chave. O Redis é o cache mais usado: guarda chave → valor na memória, com expiração automática. A pergunta difícil não é guardar, é **quando o dado deixa de valer**.

## Modelo mental

```mermaid
sequenceDiagram
  participant A as API
  participant R as Redis
  participant DB as Postgres
  A->>R: GET tickets:summary:v1
  alt hit
    R-->>A: valor
  else miss
    R-->>A: nil
    A->>DB: SELECT count(*) ... GROUP BY status
    DB-->>A: resultado
    A->>R: SET tickets:summary:v1 valor EX 60
  end
  Note over A,R: ao abrir chamado ou mudar status: DEL tickets:summary:v1
```

```mermaid
classDiagram
  direction LR
  class TicketStatsService {
    <<service>>
    -cache: Cache
    -repo: TicketRepository
    +summary() StatusSummary
    +onStatusChanged() void
  }
  class Cache {
    <<interface>>
    +get(key) string
    +set(key, value, ttlSeconds) void
    +del(key) void
  }
  class RedisCache {
    -client: Redis
  }
  class StatusSummary {
    <<value>>
    +open: number
    +inProgress: number
    +closed: number
  }
  Cache <|.. RedisCache
  TicketStatsService "1" --> "1" Cache
  TicketStatsService ..> StatusSummary : devolve
  style TicketStatsService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style Cache fill:#e5e7eb,stroke:#4b5563,color:#111827
  style RedisCache fill:#bbf7d0,stroke:#15803d,color:#052e16
  style StatusSummary fill:#fef9c3,stroke:#a16207,color:#422006
```

## Na prática

```sh
docker run -d --name redis -p 6379:6379 redis:7
npm install ioredis
redis-cli MONITOR        # observa os comandos chegando
```

```ts
async function getSummary(): Promise<StatusSummary> {
  const key = "tickets:summary:v1";
  const cached = await safely(() => redis.get(key));
  if (cached) return JSON.parse(cached);
  const summary = await repo.countByStatus();
  await safely(() => redis.set(key, JSON.stringify(summary), "EX", 60)); // TTL de 60 s
  return summary;
}

// Redis fora do ar = miss. A API fica mais lenta, mas responde.
async function safely<T>(command: () => Promise<T>): Promise<T | null> {
  try { return await command(); }
  catch (error) { log.warn({ error }, "cache indisponível"); return null; }
}

async function changeStatus(id: number, to: Status) {
  const ticket = await repo.updateStatus(id, to);
  await safely(() => redis.del("tickets:summary:v1"));      // invalida depois de gravar
  return ticket;                                            // abrir chamado invalida igual
}
```

1. Cacheie leituras caras e frequentes; não cacheie tudo.
2. Sempre com TTL: se a invalidação falhar, o dado velho expira sozinho.
3. Inclua uma versão na chave (`v1`) para trocar o formato sem conflito.
4. `DEL` recebe nomes exatos e não aceita `*`. Para invalidar um grupo, liste as chaves que você conhece ou troque a versão no nome.
5. Configure o cliente para falhar rápido (`maxRetriesPerRequest` e tempo limite), senão a queda do Redis vira espera.
6. Meça: taxa de acerto (*hit rate*) e latência antes e depois.

> [!DICA]
> Se o Redis cair, a API deve continuar funcionando, só mais lenta: trate erro do cache como miss.

> [!ATENCAO]
> Quando uma chave muito usada expira, centenas de requisições vão ao banco ao mesmo tempo (*cache stampede*). Mitigue com TTL com variação aleatória ou um lock curto para recalcular.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f46/f07-redis-cache-aside/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-redis-cache-aside
```

## Erros comuns

- Cache sem TTL.
- Invalidar antes de gravar no banco.
- Cachear dado por usuário numa chave global.
- API que cai junto com o Redis.

## Teste-se

1. O que acontece num miss?
2. Por que ter TTL mesmo invalidando na escrita?
3. O que é cache stampede?

## Para registrar no seu resumo

- Cache-aside: procura → banco no miss → guarda com TTL.
- Invalida depois de gravar; chave versionada.
- Falha do cache = miss, não erro.

## Gabarito

1. A aplicação lê do banco, grava o resultado no cache com TTL e responde.
2. Se a invalidação falhar (erro, outro caminho de escrita esquecido), o TTL limita por quanto tempo o dado velho é servido.
3. Muitas requisições encontram a mesma chave expirada ao mesmo tempo e vão todas ao banco, que pode cair com o pico.
