# Rate limit com Redis

> **Pergunta central:** como impeço que um cliente (ou um ataque) faça requisições demais e derrube a API para todos?

## Ideia central

**Rate limit** é um teto de requisições por cliente num intervalo: por exemplo, 5 tentativas de login por minuto por IP. Acima do teto, a API responde **429 Too Many Requests** com o cabeçalho `Retry-After`. O contador precisa ser compartilhado entre todas as instâncias da API, por isso fica no **Redis**, que tem operações atômicas (`INCR`) e expiração. Os algoritmos mais comuns são **janela fixa** (simples), **janela deslizante** (mais justo) e **token bucket** (permite picos curtos).

## Modelo mental

```mermaid
flowchart LR
  R[Requisição] --> K["chave = rl:login:IP:minuto"]
  K --> I[INCR no Redis]
  I --> C{contador > 5?}
  C -- não --> OK[segue para a rota]
  C -- sim --> T[429 + Retry-After]
  I -.primeira vez.-> E[EXPIRE 60 s]
```

| Algoritmo | Como funciona | Bom para |
|---|---|---|
| Janela fixa | conta por minuto cheio | simples; permite rajada na virada |
| Janela deslizante | conta os últimos 60 s | login e APIs públicas |
| Token bucket | ganha fichas por tempo, gasta por requisição | tolerar picos curtos |

## Na prática

```ts
async function rateLimit(key: string, limit: number, windowSeconds: number) {
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, windowSeconds);
  return { allowed: count <= limit, remaining: Math.max(0, limit - count) };
}

app.post("/sessions", async (req, res, next) => {
  const minute = Math.floor(Date.now() / 60_000);
  const { allowed } = await rateLimit(`rl:login:${req.ip}:${minute}`, 5, 60);
  if (!allowed) return res.set("Retry-After", "60").status(429).json({ error: "Muitas tentativas. Tente em 1 minuto." });
  next();
});
```

Teste o limite:

```sh
for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w "%{http_code}\n" -X POST localhost:3000/sessions; done
```

1. Limite por algo que identifique o cliente: IP no login, usuário nas rotas autenticadas.
2. Limites diferentes por rota: login e criação são mais rígidos que leitura.
3. Responda 429 com `Retry-After` e mensagem clara.
4. Teste: a sexta tentativa recebe 429 e, depois da janela, volta a passar.

> [!DICA]
> No NestJS existe o `@nestjs/throttler`, e no Fastify o `@fastify/rate-limit`, ambos com armazenamento em Redis. Faça a versão à mão uma vez para entender o que eles fazem.

> [!ATENCAO]
> Atrás de proxy ou load balancer, `req.ip` pode ser sempre o IP do proxy. Configure `trust proxy` corretamente, senão todos os usuários dividem o mesmo limite.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f46/f07-rate-limit/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-rate-limit
```

## Erros comuns

- Contador na memória de uma instância só.
- `INCR` e `EXPIRE` sem cuidado: a chave nunca expira.
- Mesmo limite para todas as rotas.
- 429 sem dizer quando tentar de novo.

## Teste-se

1. Por que o contador fica no Redis e não na memória?
2. Qual a diferença entre janela fixa e deslizante?
3. Que status e cabeçalho a API devolve acima do limite?

## Para registrar no seu resumo

- Teto por cliente e janela; contador compartilhado no Redis.
- 429 + `Retry-After`.
- Limites por rota; cuidado com o IP atrás de proxy.

## Gabarito

1. Porque a API roda em várias instâncias; um contador na memória de cada uma deixaria passar N vezes o limite.
2. A janela fixa zera a contagem a cada minuto cheio e permite rajada na virada. A deslizante conta os últimos 60 s a partir de agora, mais justa.
3. `429 Too Many Requests` com `Retry-After` dizendo em quantos segundos tentar de novo.
