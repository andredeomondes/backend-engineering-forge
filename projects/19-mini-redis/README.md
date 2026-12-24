---
id: project-19-mini-redis
title: Limitador Redis
status: planned
trail: true
estimatedHours: 4
unlockAfter: null
---

# Limitador Redis

**Na trilha:** Bloco 2 · sem IA.

## O que você vai construir

Um limite de chamadas por usuário, porque cada chamada de IA custa dinheiro.
**Única novidade:** um contador compartilhado que expira sozinho.

## Tela opcional

O mini é de backend e não pede tela. Se quiser ver a ideia funcionando, siga este desenho.

![Tela opcional](../../docs/telas/mini-redis.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  U([Usuário]) --> P[Pedir resumo]
  P --> C{Ainda tem cota?}
  C -- sim --> R[Responder 200]
  C -- não --> N[Responder 429 e quando tentar de novo]
```

### Classes do código

```mermaid
classDiagram
  direction LR
  class RateLimiter {
    <<service>>
    -store: CounterStore
    -limit: number
    -windowSeconds: number
    +check(userId) Decision
  }
  class CounterStore {
    <<interface>>
    +hit(key, windowSeconds) Count
  }
  class RedisCounterStore
  class MemoryCounterStore
  class Decision {
    <<type>>
    +allowed: boolean
    +remaining: number
    +retryAfterSeconds: number
  }
  RateLimiter "1" --> "1" CounterStore
  CounterStore <|.. RedisCounterStore
  CounterStore <|.. MemoryCounterStore : teste da regra
  RateLimiter ..> Decision : devolve
  style RateLimiter fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style CounterStore fill:#e5e7eb,stroke:#4b5563,color:#111827
  style RedisCounterStore fill:#bbf7d0,stroke:#15803d,color:#052e16
  style MemoryCounterStore fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Decision fill:#fef9c3,stroke:#a16207,color:#422006
```

### Por que precisa ser atômico

```mermaid
sequenceDiagram
  participant A as API 1
  participant R as Redis
  participant B as API 2
  A->>R: soma 1 e define prazo se for a primeira
  R-->>A: 5
  B->>R: soma 1 e define prazo se for a primeira
  R-->>B: 6
  Note over B: 6 passa do limite, responde 429
```

Ler, somar no código e gravar deixaria as duas APIs lerem 4 e liberarem as duas.

### Decisão que você precisa tomar

Se o Redis cair, a API libera ou recusa? Liberar mantém o serviço, mas perde o controle
de custo. Recusar protege o custo, mas para o serviço. Escolha, escreva o motivo e teste.

### Estrutura de pastas

```text
19-mini-redis/
├── compose.yaml
├── src/rate-limiter.ts      regra pura
├── src/redis-store.ts       script atômico
├── src/server.ts            uma rota de exemplo
├── tests/rule.test.ts       com MemoryCounterStore
└── tests/redis.test.ts      integração com Redis real
```

## Passo a passo

### Passo 1 · Subir o Redis (20 min)

```sh
cd projects/19-mini-redis
npm install
npm test
docker compose up -d --wait
npm run test:redis
```

### Passo 2 · Regra sem Redis (60 min)

Faça passar `tests/rule.test.ts`: limite, prazo e contagem restante, com relógio falso e sem Docker.

### Passo 3 · Contador no Redis (90 min)

Some e defina o prazo na mesma operação, com um script Lua curto. Teste o que acontece se
o processo morrer entre as duas ações quando elas são separadas.

### Passo 4 · Duas instâncias (70 min)

Suba o servidor em duas portas e dispare 20 pedidos simultâneos do mesmo usuário.

## Pronto quando

- [ ] De 20 pedidos simultâneos com limite 5, exatamente 5 passam e 15 recebem 429.
- [ ] O limite vale para as duas instâncias somadas.
- [ ] Depois do prazo, o usuário volta a passar. O teste espera pela condição, sem pausa fixa.
- [ ] O comportamento sem Redis está decidido e testado.

## Como trabalhar

- Todo o código é seu: neste miniprojeto a IA não escreve código. Ela pode explicar um conceito depois da sua tentativa.
- Tente 25 minutos antes de pedir uma pista. As dicas têm 3 níveis: pergunta, direção e exemplo parecido.
- Passou de 1,5 vez o tempo previsto? Reduza o escopo ao critério principal e feche.
- Só abra o próximo miniprojeto depois de fazer a parte "Leve para o TicketAtlas".

## Dicas

1. O que acontece com uma chave que recebeu `INCR` mas nunca recebeu prazo?
2. Um script Lua roda inteiro sem outro comando no meio.
3. Retorne o contador e o tempo restante na mesma resposta do script.

## Leve para o TicketAtlas

- Um guard do NestJS que protege só as rotas que chamam IA.
- O mesmo Redis servirá à fila. Use prefixos diferentes para limite, cache e fila.

## Pergunta de entrevista

"Por que o contador fica no Redis e não na memória do processo?"

O código inicial e os testes já estão na pasta, e os testes começam falhando.
Só este roteiro já pode ser estudado e desenhado antes de a unidade chegar.
