# Fastify e testes de contrato HTTP

> **Pergunta central:** como troco o servidor por baixo da API (Express → Fastify) e provo que o cliente não percebeu?

## Ideia central

**Fastify** é um servidor HTTP para Node com dois diferenciais: valida e serializa com **JSON Schema** por rota, e é bem mais rápido que o Express. O NestJS roda sobre qualquer um dos dois (`FastifyAdapter`). Um **teste de contrato** descreve a API do ponto de vista do cliente: método, rota, corpo, status e formato da resposta. Se o mesmo conjunto de testes passa nas duas versões, a troca é segura.

## Modelo mental

```mermaid
flowchart LR
  T[http.test.ts · contrato] -->|mesmos casos| E[API sobre Express]
  T -->|mesmos casos| F[API sobre Fastify]
  E --> D[Domínio e service · iguais]
  F --> D
```

```mermaid
classDiagram
  direction LR
  class ContractCase {
    <<value>>
    +method: string
    +path: string
    +body: object
    +expectedStatus: number
    +expectedShape: object
  }
  class ContractSuite {
    <<service>>
    +cases: ContractCase[]
    +run(baseUrl) Report
  }
  class Report {
    +passed: number
    +failed: ContractCase[]
  }
  ContractSuite "1" *-- "1..*" ContractCase
  ContractSuite ..> Report : gera
  style ContractCase fill:#fef9c3,stroke:#a16207,color:#422006
  style ContractSuite fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style Report fill:#bbf7d0,stroke:#15803d,color:#052e16
```

## Na prática

Fastify puro, com schema:

```ts
import Fastify from "fastify";
const app = Fastify({ logger: true });

app.post("/tickets", {
  schema: {
    body: { type: "object", required: ["title"], properties: { title: { type: "string", minLength: 1, maxLength: 80 } }, additionalProperties: false },
    response: { 201: { type: "object", properties: { id: { type: "integer" }, title: { type: "string" }, status: { type: "string" } } } },
  },
}, async (request, reply) => reply.code(201).send(await service.open(request.body)));

await app.listen({ port: 3001 });
```

NestJS sobre Fastify:

```ts
const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
```

O contrato, apontando para qualquer versão:

```ts
const base = process.env.API_URL ?? "http://localhost:3000";
test("POST /tickets com título vazio → 400 no mesmo formato", async () => {
  const response = await fetch(`${base}/tickets`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "" }) });
  assert.equal(response.status, 400);
  assert.equal(typeof (await response.json()).error, "string");
});
```

```sh
API_URL=http://localhost:3000 node --test tests/http.test.ts   # Express
API_URL=http://localhost:3001 node --test tests/http.test.ts   # Fastify
npx autocannon -c 50 -d 10 http://localhost:3001/tickets       # mede requisições por segundo
```

1. Escreva o contrato antes de trocar o servidor.
2. Fixe o **formato do erro**: cada framework tem um padrão diferente e é aí que o cliente quebra.
3. Meça com `autocannon` nas duas versões e registre os números.
4. Use o schema de resposta do Fastify: ele também impede vazar campos que não estão no schema.

> [!DICA]
> O ganho de desempenho só importa se o gargalo for o servidor HTTP. Se cada requisição espera 50 ms de banco, trocar de framework muda pouco. Meça antes de decidir.

> [!ATENCAO]
> Middlewares do Express (`app.use(cors())`) não funcionam no Fastify; ele usa plugins (`@fastify/cors`). Revise tudo o que está pendurado no servidor.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f44/f09-fastify-contrato/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f09-fastify-contrato
```

## Erros comuns

- Trocar o servidor sem teste de contrato.
- Aceitar o formato de erro padrão do novo framework.
- Concluir "é mais rápido" sem medir.
- Esquecer CORS, compressão e limites de corpo na migração.

## Teste-se

1. O que um teste de contrato verifica?
2. Que vantagem o schema de resposta do Fastify traz?
3. Quando trocar Express por Fastify não melhora nada?

## Para registrar no seu resumo

- Contrato = visão do cliente: método, rota, status e formato.
- Mesma suíte nas duas versões prova a troca.
- Meça com `autocannon`; o gargalo costuma ser o banco.

## Gabarito

1. Método, rota, corpo, status e formato da resposta e do erro, do ponto de vista de quem chama.
2. Serializa mais rápido e só envia os campos declarados, evitando vazar dados.
3. Quando o gargalo é o banco ou outro serviço: o servidor HTTP é uma fração pequena do tempo da requisição.
