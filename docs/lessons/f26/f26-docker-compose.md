# Docker: Dockerfile multi-stage e Compose com Postgres e Redis

> **Pergunta central:** como faço o TicketAtlas subir igual em qualquer máquina, com banco e cache, com um comando?

## Ideia central

Uma **imagem** é o pacote imutável da aplicação, com Node, dependências e código. Um **container** é essa imagem rodando. O build **multi-stage** separa o estágio que instala e checa (com ferramentas de desenvolvimento) do estágio final, só com o necessário para rodar, que fica menor e com menos superfície de ataque. O **Compose** descreve vários serviços (api, postgres, redis), as redes e os volumes num arquivo só.

## Modelo mental

```mermaid
flowchart LR
  subgraph build[Dockerfile]
    B1[stage deps: npm ci] --> B2[stage check: typecheck + test]
    B2 --> B3[stage runtime: node:24-slim + src + deps de produção]
  end
  B3 --> IMG[(imagem ticketatlas-api)]
  subgraph compose[docker compose up]
    API[api :3000] --> DB[(postgres :5432)]
    API --> RD[(redis :6379)]
    DB --- V[(volume pgdata)]
  end
  IMG --> API
```

## Na prática

```dockerfile
# Dockerfile
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM deps AS check
COPY . .
RUN npm run typecheck && npm test

FROM node:24-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
USER node
EXPOSE 3000
HEALTHCHECK CMD node -e "fetch('http://localhost:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "src/server.ts"]
```

```yaml
# compose.yaml
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://postgres:dev@db:5432/ticketatlas
      REDIS_URL: redis://redis:6379
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:17
    environment: { POSTGRES_PASSWORD: dev, POSTGRES_DB: ticketatlas }
    volumes: ["pgdata:/var/lib/postgresql/data"]
    healthcheck: { test: ["CMD", "pg_isready", "-U", "postgres"], interval: 5s, retries: 10 }
  redis:
    image: redis:7
volumes:
  pgdata:
```

```sh
docker compose up --build      # sobe tudo
docker compose logs -f api     # acompanha a API
docker compose down -v         # derruba e apaga o volume
```

1. `.dockerignore` com `node_modules`, `.git` e `.env`.
2. Dentro do Compose, o host do banco é o **nome do serviço** (`db`), não `localhost`.
3. Rode como usuário sem privilégios (`USER node`).
4. Segredos por variável de ambiente, nunca dentro da imagem.

> [!DICA]
> O teste do marco 7 é simples: clone o repositório numa pasta vazia, rode `docker compose up --build` e abra `/health`.

> [!ATENCAO]
> `depends_on` sem `condition: service_healthy` só espera o container *iniciar*, não o Postgres aceitar conexões.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f26/f26-docker-compose/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-docker-compose
```

## Erros comuns

- Usar `localhost` para falar com outro container.
- Copiar `.env` para dentro da imagem.
- Imagem final com dependências de desenvolvimento.
- Perder os dados por não usar volume.

## Teste-se

1. O que o multi-stage tira da imagem final?
2. Por que a API usa `db` como host?
3. Para que serve o health check?

## Para registrar no seu resumo

- Imagem = pacote; container = processo.
- Multi-stage: build e teste separados do runtime.
- Compose: serviços, rede, volumes e health check.

## Gabarito

1. Ferramentas e dependências de desenvolvimento, código-fonte de teste e caches de build: a imagem fica menor e com menos superfície de ataque.
2. Na rede do Compose, cada serviço é encontrado pelo nome; `localhost` dentro do container é o próprio container.
3. Dizer se o serviço está pronto de verdade; o Compose espera o banco saudável antes de subir a API, e orquestradores reiniciam o que falha.
