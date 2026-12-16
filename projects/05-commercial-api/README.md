---
id: project-05-commercial-api
title: API Comercial
status: planned
estimatedHours: 85
unlockAfter: null
---

# API Comercial

**Arquivo (opcional):** projeto em Java, fora da trilha principal desde o [ADR 0007](../../docs/adr/0007-ai-engineer-ts-python.md). Faça se quiser praticar Java e Spring em paralelo.

## Negócio e problema

Um pequeno comércio precisa registrar pedidos sem vender além do estoque.

## Stack

Spring Boot, JPA/Hibernate, PostgreSQL, Flyway e Testcontainers para validar persistência real.

## Requisitos

- Funcionais — Gerir clientes e produtos, reservar estoque e consultar pedidos paginados.
- Não funcionais — Contrato OpenAPI estável e mudanças de schema versionadas.
- História e tarefa técnica — Como vendedor, quero fechar pedido; modele DTOs e defina o limite da transação.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  V([Vendedor]) --> CP[Cadastrar produto e cliente]
  V --> FP[Fechar pedido]
  FP --> K{Estoque para todos os itens?}
  K -- sim --> RS[Reserva estoque e confirma]
  K -- não --> RJ[Rejeita sem mexer no estoque]
  V --> CN[Cancelar pedido e devolver estoque]
  G([Gerente]) --> LP[Listar pedidos paginados]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Customer {
    <<Entity>>
    -id: Long
    -name: String
    -email: String
  }
  class Product {
    <<Entity>>
    -id: Long
    -sku: String
    -priceCents: long
    -stock: int
    +reserve(int qty) void
    +release(int qty) void
  }
  class Order {
    <<Entity>>
    -id: Long
    -status: OrderStatus
    -createdAt: Instant
    +total() long
    +cancel() void
  }
  class OrderItem {
    <<Entity>>
    -quantity: int
    -unitPriceCents: long
  }
  class OrderStatus {
    <<enumeration>>
    OPEN
    CONFIRMED
    CANCELLED
  }
  class OrderService {
    <<Service>>
    +place(PlaceOrderRequest r) OrderResponse
    +cancel(Long id) void
  }
  class OrderRepository {
    <<JpaRepository>>
  }
  class ProductRepository {
    <<JpaRepository>>
    +findAllByIdForUpdate(ids) List~Product~
  }
  class OrderController {
    <<RestController>>
    +place(body) ResponseEntity
    +list(Pageable p) Page
  }
  Customer "1" --> "0..*" Order : compra
  Order "1" *-- "1..*" OrderItem : itens
  OrderItem "0..*" --> "1" Product : produto
  Order --> OrderStatus
  OrderController --> OrderService
  OrderService --> OrderRepository
  OrderService --> ProductRepository
  style Customer fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Product fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Order fill:#bbf7d0,stroke:#15803d,color:#052e16
  style OrderItem fill:#bbf7d0,stroke:#15803d,color:#052e16
  style OrderStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style OrderService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style OrderRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style ProductRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style OrderController fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Fluxo: fechar pedido (limite da transação)

```mermaid
sequenceDiagram
  autonumber
  actor V as Vendedor
  participant C as OrderController
  participant S as OrderService (@Transactional)
  participant P as ProductRepository
  participant DB as PostgreSQL
  V->>C: POST /orders {customerId, items}
  C->>S: place(dto validado)
  S->>P: findAllByIdForUpdate(ids)
  P->>DB: SELECT ... FOR UPDATE
  alt estoque suficiente
    S->>S: product.reserve(qty) para cada item
    S->>DB: INSERT order + items, UPDATE stock
    S-->>C: OrderResponse
    C-->>V: 201 Created
  else falta estoque
    S-->>C: InsufficientStockException
    C-->>V: 409 ProblemDetail (rollback automático)
  end
```

### Banco de dados (ER)

```mermaid
erDiagram
  CUSTOMERS ||--o{ ORDERS : compra
  ORDERS ||--|{ ORDER_ITEMS : contem
  PRODUCTS ||--o{ ORDER_ITEMS : vendido_em
  CUSTOMERS {
    bigint id PK
    text name
    text email UK
  }
  PRODUCTS {
    bigint id PK
    text sku UK
    bigint price_cents "CHECK > 0"
    int stock "CHECK >= 0"
  }
  ORDERS {
    bigint id PK
    bigint customer_id FK
    text status "OPEN | CONFIRMED | CANCELLED"
    timestamptz created_at
  }
  ORDER_ITEMS {
    bigint order_id PK,FK
    bigint product_id PK,FK
    int quantity "CHECK > 0"
    bigint unit_price_cents
  }
```

### Estrutura de pastas (Spring Boot)

```text
commercial-api/
├── pom.xml  compose.yaml
└── src/main/java/dev/forge/commercial/
    ├── catalog/    Product, Customer, controllers e repositórios do catálogo
    ├── orders/     Order, OrderItem, OrderService, OrderController, DTOs
    ├── shared/     tratamento de erro (ProblemDetail), configuração, segurança
    └── CommercialApiApplication.java
src/main/resources/db/migration/   V1__catalog.sql, V2__orders.sql (Flyway)
src/test/java/...                  testes de regra (JUnit/Mockito) e de integração (Testcontainers)
```

Organização **por funcionalidade** (`catalog/`, `orders/`), não por tipo
técnico: tudo de pedidos fica junto.

## Passo a passo

### Passo 1 · Criar o projeto no terminal

```sh
curl https://start.spring.io/starter.zip -d type=maven-project -d javaVersion=21 -d groupId=dev.forge -d artifactId=commercial-api -d dependencies=web,data-jpa,validation,postgresql,flyway,actuator,testcontainers -o commercial-api.zip
tar -xf commercial-api.zip -C commercial-api
cd commercial-api
git init
./mvnw -q test
```

(Ou gere o mesmo pelo site start.spring.io com essas dependências.)

### Passo 2 · Banco local e primeira migration

```yaml
# compose.yaml
services:
  db:
    image: postgres:17
    environment: { POSTGRES_DB: commercial, POSTGRES_PASSWORD: dev }
    ports: ["5432:5432"]
```

`V1__catalog.sql` com `products` (`CHECK (stock >= 0)`) e `customers`.
**Pronto quando:** `docker compose up -d` + `./mvnw spring-boot:run` aplica a migration.

### Passo 3 · Marcos

| Marco | Faça | Pronto quando |
|---|---|---|
| Catálogo | CRUD de produto e cliente com DTO e validação | teste de integração com Testcontainers |
| Pedidos e estoque | `place` transacional com `FOR UPDATE` | pedido rejeitado preserva o estoque; teste concorrente |
| Cancelamento | `cancel` devolve estoque | estoque volta ao valor anterior |
| Contrato | springdoc OpenAPI, erros como `ProblemDetail` | contrato cobre 400, 404 e 409 |
| Segurança | Spring Security por papel | vendedor não acessa relatório de gerente |

## Marcos

Catálogo → pedidos/estoque → autenticação e publicação do contrato.

Entregue cada marco em um PR com um caso de aceitação executável. Demonstre a
mudança e registre uma decisão antes de iniciar o próximo marco.

## Desafio e casos de erro

- Desafio individual — Inclua cancelamento com devolução de estoque.
- Casos a verificar — Item indisponível, produto removido, página vazia e pedido inválido.

## Testes, segurança e ambiente local

- Testes — JUnit/Mockito na regra e Testcontainers para migration, transação e paginação.
- Segurança — Autorização por papel e recurso, validação e dados de demonstração sintéticos.
- Execução local — Compose para API e banco; documentar seed, health e teste Maven.

## Aceitação e conclusão

- [ ] Pedido rejeitado preserva estoque; instalação limpa aplica migrations; contrato cobre erros.
- [ ] Um ambiente limpo reproduz a execução e os testes documentados.
- [ ] Os casos de erro têm evidência e o estudante defendeu uma decisão sem IA.
- [ ] Artefatos de portfólio foram revisados e a rubrica preenchida.

Use a [rubrica do Forge](../README.md#rubrica-por-projeto) com os requisitos e
critérios acima.

## Entrevista, extensão e portfólio

- Entrevista — Como detectar N+1 e quais os custos de cada correção?
- Extensão opcional — Comparar paginação offset e cursor com EXPLAIN.
- Portfólio — README em inglês, diagrama, OpenAPI e teste de integração.

Brief de catálogo. Código inicial, exercícios e testes serão materializados
perto da prática.
