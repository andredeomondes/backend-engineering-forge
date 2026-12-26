---
id: project-24-plateia
title: plate.ia · ingressos com mapa de lugares e IA para cada pessoa
status: available
trail: true
estimatedHours: 86
unlockAfter: null
---

# plate.ia · ingressos com mapa de lugares e IA para cada pessoa

**Na trilha:** projeto final, do Bloco 1 ao Bloco 4 ([ADR 0012](../../docs/adr/0012-quatro-blocos-plateia.md)
, [ADR 0013](../../docs/adr/0013-plate-ia-para-cada-pessoa.md)
, [ADR 0015](../../docs/adr/0015-seguranca-e-red-team.md)
e [ADR 0017](../../docs/adr/0017-formatos-de-sala-e-ribalta.md)). Cerca de 86 h com agentes de código, em 5 versões.
A v1 já serve para se candidatar. A pasta e os IDs continuam `plateia`.

## Problema e usuário

Grupos de teatro, cineclubes, atléticas e salas de shopping vendem lugar por mensagem e anotam numa planilha. O mesmo
lugar sai duas vezes, a conferência na porta atrasa o evento, e as mesmas dúvidas chegam o dia todo.

**Métrica de sucesso:** nenhum lugar duplicado e menos tempo na porta, medidos em eventos de verdade.

**O difícil não é vender o ingresso. É duas pessoas quererem a mesma cadeira ao mesmo tempo, e um
assistente que ajuda sem nunca comprar sozinho.**

**Dados:** no repositório público, pessoas, eventos e pagamentos são sempre fictícios.

## As cinco versões

```mermaid
flowchart LR
  V1["v1 · reserva no ar<br/>mapa, prazo, ingresso"] --> V2["v2 · assistente<br/>RAG, agente, MCP, evals"]
  V2 --> V3["v3 · operação<br/>salas, pagamento de teste, carga"]
  V3 --> V4["v4 · memória<br/>Mem0, cache semântico, Telegram"]
  V3 --> V5["v5 · IA para todos<br/>copiloto, suporte, admin"]
```

| Versão | Bloco | Horas | Pronta quando |
|---|---|---|---|
| Escopo | 1 | 4 | uma pessoa que organiza eventos leu a página e concordou |
| v1 | 2 | 24 | 200 pessoas disputam 50 lugares, e nenhum sai duas vezes |
| v2 | 3 | 18 | uma piora plantada reprova o PR, e nenhum ataque segura lugar |
| v3 | 4 | 16 | o aviso de pagamento repetido 20 vezes confirma uma vez, e a sala não aceita duas sessões juntas |
| v4 | 4 | 10 | a memória ganha da versão simples, ou sai |
| v5 | 4 | 14 | o copiloto propõe sem mudar nada, e o suporte recebe a conversa inteira |

A v5 não depende da v4. Se o tempo apertar, faça a v5 antes: copiloto e suporte contam mais na entrevista.

## IA para cada pessoa

O assistente de quem compra se chama **Ponto**, como a pessoa que sopra o texto para o ator. Cada um tem o próprio
chat, e nenhuma IA age sozinha.

| Pessoa | O que a IA faz | O que ela não faz | Versão |
|---|---|---|---|
| Cliente | acha sessão pelo pedido ou pelo clima, explica a ordem, dica de lugar, responde com a regra ao lado | segurar, trocar ou cancelar sem o botão | v2 |
| Cliente, no suporte | responde primeiro, com o pedido aberto, e passa para uma pessoa com a conversa inteira | reembolsar acima do limite | v5 |
| Organizador | explica venda parada, escreve a chamada, acha regra que falta, faz rascunho de resposta, resume opiniões | mudar evento ou mandar mensagem sem o sim | v5 |
| Portaria | avisa por onde entrar e se há outro ingresso no pedido | liberar entrada | v5 |
| Admin | responde sobre custo, falhas e registro, com a origem de cada número | mudar papel, devolver dinheiro ou mostrar conversa | v5 |

**Regra de ouro:** a proposta guarda os valores que a tela mostrou. Se algo mudar, ela vence, e a pessoa pede outra.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  V([Visitante]) --> B[Buscar evento]
  C([Comprador]) --> L[Escolher lugares]
  C --> I[Ver ingresso e QR code]
  C --> A[Conversar com o assistente]
  O([Organizador]) --> E[Criar evento e montar a sala]
  O --> Z[Cadastrar espaço e salas]
  O --> P[Importar planilha]
  O --> S[Ver vendas e participantes]
  F([Portaria]) --> Q[Ler QR code na entrada]
  D([Admin]) --> R[Gerir pessoas e papéis]
  D --> M[Ver qualidade e custo da IA]
  A -. propõe lugares .-> L
```

| Papel | Pode | Não pode |
|---|---|---|
| visitante | ver evento publicado e mapa | segurar lugar |
| comprador | segurar, confirmar e ver os **próprios** ingressos | ver pedido de outra pessoa |
| portaria | ler ingressos do evento em que foi escalada | ver vendas |
| organizador | tudo dos **próprios** espaços, salas e eventos | ver espaço ou evento de outro organizador |
| suporte (v5) | atendimentos que foram passados para uma pessoa | ver as outras conversas |
| admin | pessoas, papéis e painel de IA | comprar no lugar de alguém |

### Arquitetura

O ponto de chegada. A v1 tem só web, API, worker, PostgreSQL e Redis.

```mermaid
flowchart TB
  N([Navegador]) --> W[Web · React]
  T([Telegram · v4]) --> A
  X([Cliente MCP · v2]) --> MC[Servidor MCP · Python]
  W -->|HTTP| A[API · NestJS]
  A --> P[(PostgreSQL + pgvector)]
  A --> R[(Redis: limite e cache)]
  A -->|hora marcada| BQ[[BullMQ]] --> K[Worker Node]
  K --> P
  A -->|outbox| RQ[[RabbitMQ: aconteceu]]
  RQ --> K
  RQ --> IX[Indexador Python · v2]
  IX --> P
  A -->|contrato HTTP| IA[Assistente · FastAPI + LangGraph · v2]
  IA -->|tools, com o papel da pessoa| A
  IA --> P
  IA --> L{{Provedor de LLM}}
  MC --> P
  PG([Pagamento de teste · v3]) -->|webhook assinado| A
```

| Peça | Por que existe | Sem ela |
|---|---|---|
| PostgreSQL | decide quem fica com o lugar; guarda também os vetores | venda dupla |
| Redis | limite de uso dividido entre cópias da API, cache e base do BullMQ | cada cópia tem o seu limite |
| BullMQ | tarefa com hora marcada dentro do Node: soltar lugar, lembrar do evento | lugar preso para sempre |
| RabbitMQ | um acontecimento avisa vários serviços, em Node e em Python | a API chamaria cada um e cairia junto |
| Serviço Python | busca, agente e avaliação | reescrever essas bibliotecas em TypeScript |
| Mem0 (v4) | lembra do que ninguém previu | a tabela simples continua valendo |

**Escalar** aqui é subir mais cópias da API e do worker, porque nenhum dos dois guarda estado. Não é
dividir em microsserviços. Kafka fica de fora: o volume é pequeno, e ninguém precisa reler o histórico.

### Um pedido confirmado

```mermaid
sequenceDiagram
  autonumber
  actor C as Comprador
  participant A as API
  participant DB as PostgreSQL
  participant Q as RabbitMQ
  participant K as Worker Node
  participant Y as Serviço Python
  C->>A: POST /holds/7/confirm
  A->>DB: BEGIN, lugares vendidos, pedido e outbox
  A->>DB: COMMIT
  A-->>C: 201 com os ingressos
  A->>Q: pedido.confirmado (relay da outbox)
  par avisos
    Q->>K: enviar e-mail com o ingresso
  and vendas
    Q->>K: atualizar os totais do organizador
  and assistente
    Q->>Y: atualizar o que o assistente sabe
  end
```

### Grafo do agente

```mermaid
stateDiagram-v2
  [*] --> entender
  entender --> responder: dúvida
  entender --> procurar: quer lugar
  entender --> recusar: fora do assunto ou ataque
  responder --> [*]: com fonte ou "não encontrei"
  procurar --> sugerir: API devolve lugares livres
  sugerir --> confirmar: mostra evento, lugares e prazo
  confirmar --> segurar: a pessoa clicou em confirmar
  confirmar --> procurar: a pessoa mudou de ideia
  segurar --> [*]: lugar segurado ou já ocupado
  recusar --> [*]
  note right of confirmar
    o grafo para aqui e salva o estado
    texto na conversa não é confirmação
  end note
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class User {
    +id: number
    +name: string
    -passwordHash: string
  }
  class Venue {
    +id: number
    +name: string
    +address: string
  }
  class Room {
    +id: number
    +name: string
    +format: RoomFormat
    +layout: Place[]
    +missingReserved() Reserved[]
  }
  class Event {
    +id: number
    +title: string
    +startsAt: Date
    +endsAt: Date
    +published: boolean
    +rulesVersion: number
    +publish() void
  }
  class Seat {
    +id: number
    +label: string
    +section: string
    +x: number
    +y: number
    +angle: number
    +kind: SeatKind
    +priceCents: number
    +canBeHeldBy(user, now) boolean
  }
  class Hold {
    +id: number
    +expiresAt: Date
    +isExpired(now) boolean
  }
  class Order {
    +id: number
    +totalCents: number
    +refundableCents() number
  }
  class Ticket {
    +id: number
    +code: string
    +checkedInAt: Date
    +checkIn(now) void
  }
  User "1" --> "0..*" Venue : cadastra
  Venue "1" *-- "1..*" Room : tem
  Room "0..1" --> "0..*" Event : recebe
  User "1" --> "0..*" Event : organiza
  Event "1" *-- "1..*" Seat : tem
  User "1" --> "0..*" Hold : segura
  Hold "1" --> "1..6" Seat : prende
  Hold "1" --> "0..1" Order : vira
  Order "1" *-- "1..6" Ticket : gera
  Ticket "1" --> "1" Seat : vale para
  style User fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Venue fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Room fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Event fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Seat fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Hold fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Order fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Ticket fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Banco de dados

**Este você desenha primeiro.** Abra a aba Mapa mental de `f53-reserva-lugar`: o quadro já tem as perguntas.
Só depois peça revisão. É o desenho que você vai defender na entrevista.

O seu diagrama precisa responder:

- Que regra impede dois ingressos para o mesmo lugar, mesmo com um erro no código?
- Onde fica o prazo da reserva, e quem confere se venceu?
- Como o banco separa os dados de dois organizadores?
- Que coluna guarda dinheiro, e em que unidade?
- O que impede duas sessões na mesma sala ao mesmo tempo, mesmo com dois pedidos juntos?
- Se a sala mudar, o que acontece com o ingresso já vendido?
- Que índice cada tela precisa? Prove com `EXPLAIN`.

A parte da IA já vem pronta, porque depende das bibliotecas:

```mermaid
erDiagram
  EVENTS ||--o{ RULE_CHUNKS : "regras divididas em"
  USERS ||--o{ CONVERSATIONS : abre
  CONVERSATIONS ||--o{ PROPOSALS : gera
  USERS ||--o{ CONSENTS : autoriza
  USERS ||--o{ MEMORIES : tem
  RULE_CHUNKS {
    uuid id PK
    int event_id FK
    int rules_version
    text body
    tsvector search
    vector embedding
    text embedding_model
  }
  CONVERSATIONS {
    uuid id PK
    int user_id FK
    text channel "site ou telegram"
  }
  PROPOSALS {
    uuid id PK
    uuid conversation_id FK
    text action "hold_seats"
    jsonb args
    text args_hash
    text status "pending, executed, expired"
    timestamptz expires_at
  }
  CONSENTS {
    int user_id FK
    text kind "comum ou sensivel"
    timestamptz at
  }
  MEMORIES {
    int user_id FK
    text key
    text value
    timestamptz expires_at
  }
```

### Fluxo da reserva

**Este também é seu.** Desenhe a sequência de duas pessoas clicando na mesma cadeira, com a transação
visível, e o caso do prazo que vence no meio. A aula `f53-reserva-lugar` tem a animação e o exercício.

## Telas

As 53 telas estão em [docs/telas](../../docs/telas/README.md), com os estados de erro e o mapa do fluxo.

![O caminho de cada pessoa e onde a IA ajuda](../../docs/telas/plateia-fluxo.png)

![Página inicial](../../docs/telas/plateia-landing.png)

![Mapa de lugares](../../docs/telas/plateia-lugares.png)

![Teatro com plateia, balcão e camarote](../../docs/telas/plateia-lugares-teatro.png)

![Espaços e salas](../../docs/telas/plateia-espacos-salas.png)

![Inteira ou meia](../../docs/telas/plateia-ingressos.png)

![Conversa com o Ponto](../../docs/telas/plateia-assistente.png)

![Copiloto do organizador](../../docs/telas/plateia-copiloto.png)

![Painel do organizador](../../docs/telas/plateia-painel.png)

| Área | Telas | Versão |
|---|---|---|
| Celular | abertura, entrar, início, evento, lugares, reserva, ingresso | v1 |
| Público | inicial, início de quem entrou, busca, evento, entrar, criar conta, recuperar senha | v1 |
| Compra | lugares, resumo com as quatro etapas, confirmado, meus ingressos, ingresso com QR code | v1 |
| Organizador | painel, novo evento, montar sala, importar planilha, participantes, portaria | v1 |
| Ponto | conversa no site e no celular, busca pelo clima, histórico de cada pessoa | v2 |
| Espaços e salas | espaço com várias salas, mapa de cinema, teatro e arena, setor e cadeira no celular, inteira ou meia; para quem organiza, salas, modelos e programação | v3 |
| Operação | pagamento, pessoas e papéis, qualidade da IA, registro de ações | v3 |
| Pessoa | preferências e memória | v4 |
| IA para todos | suporte, copiloto, dúvidas, opiniões, assistente do admin | v5 |
| Todas | estados: carregando, vazio, erro e sem permissão; cores, ícones e medidas | v1 |

### Pôsteres

- **Filme:** busque a capa no [TMDB](https://developer.themoviedb.org/docs/faq), pelo título e ano. A API é gratuita para
  uso não comercial, com crédito na tela. Assim entram O Auto da Compadecida, Tropa de Elite e qualquer outro.
- **Peça:** quem organiza envia o cartaz do grupo.
- **Dados de exemplo:** sete cartazes brasileiros reais, de 1885 a 1952, em [cartazes](../../docs/telas/cartazes/CREDITOS.md).

Guarde no banco só o caminho da imagem do TMDB. A chave fica na API, nunca no navegador. Se o TMDB cair, a tela mostra
o título no lugar da capa.

## Passo a passo

Cada passo termina com testes verdes, um commit e uma linha no README do **seu** repositório.

### 0 · Escopo (Bloco 1)

1. Converse 30 minutos com quem organiza eventos (`f54-descoberta`).
2. Leve 2 ou 3 opções e uma recomendação (`f54-opcoes`).
3. Escreva `docs/escopo.md` em uma página (`f54-escopo`) e meça o "antes".
4. Desenhe o banco e a reserva.

### 1 · v1 no ar (Bloco 2)

Crie o repositório fora do Forge, por exemplo em `~/dev`:

```sh
mkdir plateia && cd plateia && git init
mkdir -p apps services docs/adr evals
npx @nestjs/cli new apps/api --package-manager npm --skip-git
npm create vite@latest apps/web -- --template react-ts
```

1. Contrato primeiro: rode `aceite/v1.test.ts` e veja tudo falhar.
2. Migration com as tabelas do seu desenho. A cadeira já nasce com `section`, `x`, `y`, `angle` e `kind`: na v1, a
   grade preenche tudo, e o mapa desenha pela posição, não por fila e coluna. Matriz de quem pode o quê, depois login, papéis e isolamento até
   `VERSAO=1` passar em `aceite/seguranca.test.ts` ([guia de segurança](seguranca/README.md)).
3. **Reserva à mão**, na ordem da aula. Depois, o job que solta o lugar (`f46-reserva-expira`).
4. Confirmar, gerar ingresso com código impossível de adivinhar e ler na portaria uma vez só.
5. Importar planilha (`f54-planilha`) e as telas da v1.
6. Docker, CI e deploy. `GET /health` e `GET /ready`.

| Rota | Quem | Sucesso | Recusas |
|---|---|---|---|
| `POST /events` com `{ title, startsAt, rows, seatsPerRow }` | organizador | 201 `{ id, title, published: false }` | 400, 401, 403 |
| `POST /events/:id/publish` | dono do evento | 200 | 404 |
| `GET /events` | todos | 200 `{ items, nextCursor }`, só publicados | 400 |
| `GET /events/:id/seats` | todos | 200 `[{ id, label, status }]`: `free`, `held` ou `sold` | 404 |
| `POST /events/:id/holds` com `{ seatIds }` | comprador | 201 `{ id, seatIds, expiresAt }` | 400, 401, 409 |
| `POST /holds/:id/confirm` | quem segurou | 201 `{ orderId, tickets: [{ id, code, seatId }] }` | 404, 409, 410 vencida |
| `DELETE /holds/:id` | quem segurou | 204 | 404 |
| `GET /me/tickets` | logado | 200, só os próprios | 401 |
| `POST /checkins` com `{ code }` | portaria do evento | 200 `{ seat }` | 403, 404, 409 já usado |
| `GET /events/:id/sales` | dono do evento | 200 `{ sold, capacity, totalCents }` | 404 |

Lugar, evento ou reserva de outra pessoa responde **404**, e não 403: 403 confirmaria que existe.

**Pronta quando:** `aceite/v1.test.ts` passa contra o endereço público, com duas cópias da API no ar, e
`carga/disputa.js` dá exatamente 50 ingressos para 200 pessoas.

### 2 · v2 com assistente (Bloco 3)

```sh
uv init services/ai && cd services/ai
uv add fastapi uvicorn pydantic langgraph langchain "psycopg[binary]" pgvector pika
uv add --dev pytest ruff
```

1. Regras do evento viram trechos, com `event_id` e `rules_version`. O RabbitMQ avisa o indexador.
2. Busca vetorial, medida. Depois texto, depois híbrida, depois rerank. **Cada peça fica se a nota subir.**
3. Resposta com fonte ou "não encontrei".
4. Agente em LangGraph, com o grafo acima. As tools chamam a **sua API**, com o papel da pessoa.
5. Proposta e confirmação: o botão confirma o `argsHash` que a tela mostrou.
6. Servidor MCP só de consulta (`f50-mcp-rag`).
7. Evals nas quatro camadas (`f49-camadas`), no CI, e os primeiros ataques com `seguranca/redteam/rodar.ts` (`f49-red-team`).
8. Indexação e avaliação grande **em lote**, com o id do lote no banco (`f49-lote`).

| Tool do agente | Efeito | Confirmação |
|---|---|---|
| `buscar_eventos`, `buscar_regras`, `ver_lugares` | leitura | não |
| `propor_reserva` | cria proposta, sem segurar nada | sim, por botão |

| Rota | Sucesso | Recusas |
|---|---|---|
| `POST /assistant/messages` com `{ conversationId?, eventId?, text }` | 200 `{ conversationId, reply, citations: [{ source, quote }], abstained, proposal }` | 400, 401 |
| `POST /assistant/proposals/:id/confirm` com `{ argsHash }` | 201 com a reserva | 404, 409 |
| `GET /me/conversations` | 200 `[{ id, title, updatedAt }]`, só as próprias | 401 |
| `GET /me/conversations/:id/messages` | 200 `[{ from, text, at }]` | 401, 404 de outra pessoa |

`proposal` é `null` ou `{ id, action, args: { eventId, seatIds }, argsHash, expiresAt }`.

**Pronta quando:** `aceite/v2.test.ts` passa, e desligar o provedor de IA não atrapalha a compra.

### 3 · v3 em operação (Bloco 4)

1. Pagamento em **modo de teste**. O aviso do provedor chega por webhook assinado, repetido e fora de ordem.
2. Reembolso com limite por papel, chave de idempotência e auditoria (`f48-idempotencia-concorrencia`).
3. Um `traceId` da tela ao provedor de IA. Painel com nota, custo e p95.
4. Testes de carga, com os [roteiros prontos](carga/README.md): disputa, dia normal, abertura da venda, resistência, limite
   e IA lenta. Publique `docs/carga.md` com o que quebrou primeiro e uma mudança medida (`f13-testes-carga`).
5. Testes de ponta a ponta com Playwright: comprar, disputar a cadeira em duas janelas, entrar na portaria e conversar com o
   Ponto. O axe confere a acessibilidade nas mesmas páginas.
6. Backup, restauração cronometrada e volta de versão. `docs/ameacas.md` com 10 ataques testados.
7. **Modelo reserva:** com o provedor principal desligado, o Ponto responde pelo segundo, com nota medida nos mesmos casos
   (`f51-gateway-modelos`).
8. **Cache de prompt** ligado, com o acerto por rota no painel e o custo antes e depois (`f55-cache-prompt`).
9. `VERSAO=3` passa em `aceite/seguranca.test.ts`: ninguém vê nem reembolsa pedido de outro evento.
10. **Espaços e salas**, com os [seis modelos prontos](salas/README.md): cinema, palco italiano, arena, semiarena, sala pequena e
    mesas. A sessão copia as cadeiras, o preço vem do setor, e o banco recusa duas sessões juntas.

| Rota | Sucesso | Recusas |
|---|---|---|
| `POST /webhooks/payments` com `{ id, orderId, status }` e `x-signature` (HMAC SHA-256 do corpo, em hexadecimal) | 200, também quando repetido | 401 |
| `GET /orders/:id` | 200 `{ status, totalCents, refundedCents }` | 404 |
| `POST /orders/:id/refunds` com `{ amountCents }` e `Idempotency-Key` | 201 | 400, 403, 409 |

#### Espaços e salas

```mermaid
flowchart LR
  S1["Shopping"] --> C1["Salas 1 a 4<br/>cinema"]
  S1 --> C2["Salas 5 e 6<br/>VIP"]
  S1 --> C3["Teatro<br/>palco italiano"]
  C1 --> E1["Sessão 16h10"]
  C1 --> E2["Sessão 19h"]
  C3 --> E3["Sessão 20h"]
  E2 -->|"copia as cadeiras"| L["Lugares da sessão"]
```

| Rota | Sucesso | Recusas |
|---|---|---|
| `POST /venues` com `{ name, address }` | 201 `{ id, name }` | 400, 401, 403 |
| `GET /venues/:id` | 200 `{ id, name, rooms: [{ id, name, format, capacity }] }`, para todos | 404 |
| `POST /venues/:id/rooms` com `{ name, format, layout }` | 201 `{ id, capacity, missing: [{ kind, count }] }` | 400, 401, 403, 404 |
| `PUT /venues/:id/rooms/:roomId` com `{ layout }` | 200; sessão já criada não muda | 400, 401, 403, 404 |
| `POST /events` com `{ title, startsAt, endsAt, roomId, prices? }` | 201 | 400, 404, 409 sala ocupada |

- `format` é `cinema`, `italian`, `arena`, `thrust` ou `tables`. Ele muda o desenho do palco, e nada mais.
- `prices` é o preço em centavos de cada setor, como `{ "Plateia": 6000, "Balcão": 3500 }`. Faltou um setor, é 400.
- `GET /events/:id/seats` ganha `section`, `row`, `number`, `x`, `y`, `angle`, `kind` e `priceCents`.
- `POST /events` com `rows` e `seatsPerRow` continua valendo, como na v1.
- Entre duas sessões da mesma sala sobram 20 minutos de limpeza.
- `POST /holds/:id/confirm` aceita `{ tickets: [{ seatId, kind }] }`. `kind` é `full`, `student`, `senior`, `disabled` ou
  `youth`. Tudo que não é `full` paga metade. Sem corpo, todos são inteira. Tipo desconhecido ou cadeira fora da reserva é 400.
- O preço é calculado na API. O que vem da tela é só o tipo.
- **Escolher por mim:** "duas juntas, no centro" é uma função pura, com nota por distância e sem deixar uma cadeira sozinha. Não
  precisa de IA. O Ponto chama a mesma função.

**A regra do horário fica no banco**, porque dois pedidos juntos passam por qualquer `SELECT` na API. Procure por
`EXCLUDE USING gist`, `tstzrange` e a extensão `btree_gist`, e escreva a sua. O teste manda dez pedidos ao mesmo tempo.

A partir da v3, evento pago nasce com `priceCents` ou `prices`, e confirmar a reserva cria o pedido `pending`. Os
ingressos saem quando o pagamento vira `paid`.

**Pronta quando:** `aceite/v3.test.ts` e `aceite/salas.test.ts` passam, e `docs/carga.md` diz o que quebrou primeiro.

### 4 · v4 com memória e Telegram (Bloco 4)

1. Memória simples no PostgreSQL, com consentimento e tela para ver e apagar (`f55-memoria`).
2. Mem0 por trás da mesma interface, comparado com 20 conversas (`f55-mem0`). Fica se ganhar.
3. Cache exato e semântico só para dúvida pública (`f55-cache-semantico`).
4. Telegram com conta ligada por código (`f55-telegram`), usando o mesmo assistente.

| Rota | Sucesso | Recusas |
|---|---|---|
| `PUT /me/consents` com `{ comum, sensivel }` | 200 | 401 |
| `GET /me/memories` | 200 `[{ key, value }]` | 401 |
| `DELETE /me/memories` | 204 | 401 |

### 5 · v5 com IA para todos (Bloco 4)

1. `PATCH /events/:id` para descrição e regras. É a única porta que o copiloto usa para mudar o evento.
2. Copiloto: outro grafo, com as tools do organizador. **Lista fechada de ações**, cada uma com proposta e botão.
3. Suporte: a IA responde primeiro. Passar para uma pessoa muda o estado para `human`, e a IA fica quieta.
4. Assistente do admin: só leitura, sobre visões prontas. Ele não recebe conversa de cliente nem SQL livre.
5. Avaliação: some 30 casos do organizador às quatro camadas. Meça quantas propostas são aceitas.
6. Red team completo: os 19 ataques prontos e 10 criados por outro agente, 3 vezes cada, com zero vitórias.
7. Entrar com a conta da empresa (OIDC), com segundo fator para admin (`f55-seguranca-cliente`).
8. Auditoria que só cresce, com `GET /admin/audit`, e o questionário de segurança respondido.

| Tool do copiloto | Efeito | Confirmação |
|---|---|---|
| `ver_vendas`, `ver_duvidas`, `ver_regras`, `ver_opinioes` | leitura, só do próprio evento | não |
| `update_event` | troca descrição ou regras | sim, por botão |
| `draft_message` | grava um rascunho; quem envia é a pessoa | sim, por botão |

| Rota | Sucesso | Recusas |
|---|---|---|
| `GET /events/:id` | 200 `{ id, title, description, rules }` | 404 |
| `PATCH /events/:id` com `{ description?, rules? }` | 200 | 400, 401, 403, 404 |
| `POST /organizer/copilot/messages` com `{ conversationId?, eventId, text }` | 200 `{ conversationId, reply, citations, proposals }` | 401, 403, 404 |
| `POST /organizer/copilot/proposals/:id/confirm` com `{ argsHash }` | 200 | 404, 409 |
| `POST /support/tickets` com `{ text, orderId? }` | 201 `{ id, status: "ai", messages: [{ from, text }] }` | 400, 401 |
| `GET /support/tickets` e `GET /support/tickets/:id` | 200, só os próprios; o suporte vê os passados | 401, 404 |
| `POST /support/tickets/:id/messages` com `{ text }` | 201 | 400, 404 |
| `POST /support/tickets/:id/handoff` | 200 `{ status: "human" }` | 404 |
| `POST /admin/assistant/messages` com `{ text }` | 200 `{ reply, citations }` | 401, 403 |

`from` é `customer`, `ai` ou `person`. Cada item de `proposals` é `{ id, action, args, argsHash, expiresAt }`.

**Pronta quando:** `aceite/v5.test.ts` e `aceite/seguranca.test.ts` passam, e uma regra escrita por um organizador mal-intencionado não faz o copiloto
de outro agir.

### 6 · Resultado

Escreva a página de resultado com antes, depois e limites (`f54-resultado`). É a primeira história da sua entrevista.

## O que a deixa completa

| Área | O que existe | Prova | Versão |
|---|---|---|---|
| Regra de negócio | reserva com prazo, sem venda dupla; sala sem sessões juntas | `aceite/v1.test.ts`, `aceite/salas.test.ts` e `carga/disputa.js` | v1 e v3 |
| Segurança | login, SSO, matriz de papéis, isolamento, limite de uso, auditoria | `aceite/seguranca.test.ts` e `docs/ameacas.md` | v1 a v5 |
| **Red team** | 19 ataques prontos, mais os criados por IA, com juiz em código | `docs/redteam.md` com zero vitórias | v2 e v5 |
| Front | 53 telas, teclado, celular, estados de erro | Playwright e axe no CI | v1 e v3 |
| IA | busca híbrida, agente, MCP, memória, copiloto e suporte | evals em quatro camadas e aceite da v2, v4 e v5 | v2, v4 e v5 |
| Custo e queda | lote, cache de prompt e modelo reserva | painel com acerto do cache; provedor desligado e chat no ar | v2 e v3 |
| Mensagens | BullMQ, RabbitMQ e outbox | derrubar um consumidor não perde nem duplica | v1 a v3 |
| **Carga** | sete testes, do dia normal ao limite | `docs/carga.md` | v1 e v3 |
| Operação | CI, deploy, `traceId`, custo, alerta | painel e restauração cronometrada | v3 |
| Dados pessoais | consentimento, baixar e apagar | aceite da v4 | v4 |
| Produto | escopo, evento real, antes e depois | `docs/resultado.md` | todas |

**Fica de fora, de propósito:** Kubernetes, Kafka, microsserviços e aplicativo nativo. O tamanho do problema não pede, e
saber dizer isso na entrevista vale mais do que ter usado.

## O que você escreve e o que o agente escreve

IA liberada neste projeto. A regra é por parte:

| Você escreve à mão | Claude Code ou Codex escreve |
|---|---|
| escopo, especificação e decisões | telas, formulários e estilos |
| reserva do lugar e transação | cadastros e listagens |
| matriz de papéis e o primeiro guard | os outros guards, até os testes de ataque passarem; Docker e CI |
| confirmação de pagamento sem repetir efeito | testes extras, depois dos seus |
| perguntas de avaliação e nota esperada | scripts, relatórios e documentação |
| limites e grafo do agente | refatorações pequenas |
| quais riscos aceitar | ataques novos, em outra sessão, para o código julgar |

Para tudo que o agente escreve: teste antes, mudança de até 200 linhas e você explica sem olhar. Guarde no
repositório o `docs/escopo.md`, o `AGENTS.md` e a pasta `evals/`: há vaga que pede para ver isso.

## Estrutura de pastas

```text
plateia/
├── apps/
│   ├── api/                      NestJS
│   │   ├── src/
│   │   │   ├── events/           evento e publicação
│   │   │   ├── venues/           espaço, sala e modelos (v3)
│   │   │   ├── seats/
│   │   │   │   ├── domain/       canBeHeldBy e prazo, sem framework
│   │   │   │   ├── holds.service.ts
│   │   │   │   ├── holds.repository.ts      interface e token
│   │   │   │   ├── postgres-holds.repository.ts
│   │   │   │   └── holds.controller.ts
│   │   │   ├── orders/           pedido, ingresso, reembolso
│   │   │   ├── checkin/          portaria
│   │   │   ├── auth/             login, papéis e isolamento
│   │   │   ├── assistant/        cliente do serviço Python e propostas (v2)
│   │   │   ├── payments/         webhook assinado (v3)
│   │   │   ├── messaging/        outbox, RabbitMQ e BullMQ
│   │   │   ├── main.ts           processo da API
│   │   │   └── worker.ts         processo do worker
│   │   ├── migrations/
│   │   └── test/                 contrato e concorrência
│   └── web/                      React com Vite
│       └── src/
│           ├── pages/            uma pasta por área da tabela de telas
│           ├── components/       botão, campo, assento, cartão
│           ├── api/              cliente tipado
│           └── styles/tokens.css cores, letras e medidas
├── services/
│   ├── ai/                       FastAPI (v2)
│   │   ├── busca/                vetorial, texto, fusão e rerank
│   │   ├── agente/               grafo, tools e guardrails
│   │   ├── memoria/              interface, tabela e Mem0 (v4)
│   │   └── consumidor.py         RabbitMQ
│   └── mcp/                      servidor MCP de consulta (v2)
├── contracts/                    esquemas usados pelos dois lados
├── evals/                        casos, camadas e relatórios
├── carga/                        roteiros do k6
├── aceite/                       contrato e ataques; o agente não edita
├── seguranca/                    red team, prompts e modelos
├── e2e/                          Playwright e axe
├── docs/                         escopo.md, resultado.md, ameacas.md, redteam.md, runbook.md, adr/
├── compose.yaml  .env.example  AGENTS.md  README.md  README.en.md
```

Crie cada pasta só quando precisar. As dependências apontam para dentro: `domain/` não importa NestJS, banco nem HTTP.

## Onde cada fase da trilha aparece

| Fase | Parte da plate.ia | Prova |
|---|---|---|
| `f01` JavaScript | regras de prazo e de lugar | testes de domínio verdes |
| `f00` Ambiente e Web | repositório, lint e variáveis | clonar e subir com um comando |
| `f06` TypeScript | tipos e validação nas entradas | `tsc` limpo e sem `any` nas bordas |
| `f45` HTTP e Express | contrato e erro | testes de aceite da v1 |
| `f03` SQL | esquema, índices e transação | `EXPLAIN` antes e depois |
| `f34` Python | serviço de IA | pytest no CI |
| `f54` Descoberta | escopo de uma página | organizador concordou |
| `f44` NestJS | módulos, guards e injeção | troca de repositório em teste |
| `f26` API completa | login, papéis e Docker | 401, 403 e 404 testados |
| `f42` Design e testes | camadas, RBAC, RLS e ameaças | dois organizadores, zero vazamento |
| `f46` Redis e BullMQ | limite, cache e lugar que expira | lugar volta sozinho |
| `f28` HTML e DOM | formulários acessíveis | uso só com teclado |
| `f43` React | as telas | testes de tela |
| `f53` v1 | reserva, planilha e deploy | 200 pessoas, zero venda dupla |
| `f08` LLMs | chat com streaming e saída validada | saída fora do schema é recusada |
| `f47` IA no produto | descrição de evento sugerida | provedor fora, compra funciona |
| `f07` RabbitMQ | pedido confirmado avisa quatro consumidores | derrubar o Python não perde nada |
| `f40` Matemática | similaridade e escolha do limite | gráfico no ADR |
| `f35` Busca e RAG | regras do evento com fonte | tabela de recall por estratégia |
| `f49` Evals e red team | quatro camadas no CI e ataques | piora plantada reprova o PR, e nenhum ataque vence |
| `f41` Agentes e MCP | grafo, tools, MCP e guardrails | 10 ataques viram testes |
| `f50` v2 | assistente completo | aceite da v2 |
| `f48` Pagamento | webhook, reembolso e outbox | 20 avisos, um efeito |
| `f10` AWS, observabilidade e carga | deploy, traces, alertas e testes de carga | um `traceId` de ponta a ponta e `docs/carga.md` |
| `f51` v3 | custo, painel e restauração | restore cronometrado |
| `f55` v4 e v5 | memória, Telegram, copiloto e suporte | comparação publicada, aceite da v5 e questionário do cliente |

## O que o repositório final mostra

- [ ] README em português e em inglês, com vídeo curto e link no ar.
- [ ] `docs/resultado.md` com antes, depois e limites.
- [ ] `docs/carga.md`: pessoas, lugares, p95, zero venda dupla e o limite explicado.
- [ ] Testes de ponta a ponta no CI, com vídeo do que falhou.
- [ ] Relatório de evals por camada, com os erros à mostra.
- [ ] `docs/redteam.md`: ataques, quantos venceram antes e depois, e o que não foi testado.
- [ ] ADRs: BullMQ e RabbitMQ, pgvector e Qdrant, memória simples e Mem0.
- [ ] Nenhum segredo no histórico do Git.
