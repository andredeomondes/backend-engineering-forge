---
id: project-04-postgres-marketplace-lab
title: Marketplace Database Lab
unlockAfter: sql-08
status: planned
trail: true
estimatedHours: 24
---

# Projeto 4 — Marketplace Database Lab

**Na trilha:** Etapa 1 · opcional na unidade 1.6. Use as partes de índices, `EXPLAIN` e concorrência; o resto fica para quando quiser aprofundar.

Projete o banco de um marketplace de pedidos sem ORM. O projeto consolida
modelagem, consultas, transações, concorrência, índices, migrations, segurança
e operação básica.

## Cenário

O sistema administra clientes, catálogo, estoque e pedidos. Dois compradores
podem tentar adquirir a última unidade; relatórios precisam paginar e responder
com desempenho justificável; entradas vêm de uma futura API e nunca podem ser
concatenadas ao SQL.

## Entregáveis

- modelo entidade-relacionamento;
- migrations incrementais e seed determinístico;
- constraints e relacionamentos;
- consultas de catálogo, pedidos e receita;
- transação de criação de pedido;
- teste de concorrência contra overselling;
- paginação por cursor;
- relatório de índices com `EXPLAIN (ANALYZE, BUFFERS)`;
- role de aplicação com least privilege;
- backup e restore local;
- README de decisões e limitações.

## Estrutura preparada

- [`docs/project-brief.md`](docs/project-brief.md) — requisitos e riscos;
- [`docs/acceptance-checklist.md`](docs/acceptance-checklist.md) — gate;
- [`migrations/README.md`](migrations/README.md) — convenção das migrations;
- [`queries/README.md`](queries/README.md) — catálogo de consultas;
- [`tests/README.md`](tests/README.md) — estratégia de verificação.

Nenhuma migration ou consulta de solução foi criada. Você produzirá os
artefatos depois da liberação.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  C([Comprador]) --> B[Ver catálogo paginado]
  C --> O[Criar pedido]
  O --> K{Estoque suficiente?}
  K -- sim --> R[Reserva e baixa o estoque]
  K -- não --> N[Recusa sem vender a mais]
  A([Analista]) --> RV[Relatório de receita por período]
  DBA([Operador]) --> BK[Backup e restore]
```

### Modelo de dados (UML de classes)

```mermaid
classDiagram
  direction LR
  class Customer {
    +id: bigint
    +email: text
    +name: text
    +createdAt: timestamptz
  }
  class Product {
    +id: bigint
    +sku: text
    +name: text
    +priceCents: int
    +active: boolean
  }
  class Inventory {
    +productId: bigint
    +available: int
    +reserved: int
  }
  class Order {
    +id: bigint
    +status: OrderStatus
    +totalCents: int
    +createdAt: timestamptz
  }
  class OrderItem {
    +quantity: int
    +unitPriceCents: int
  }
  class OrderStatus {
    <<enumeration>>
    pending
    paid
    cancelled
  }
  Customer "1" --> "0..*" Order : faz
  Order "1" *-- "1..*" OrderItem : itens
  OrderItem "0..*" --> "1" Product : de
  Product "1" *-- "1" Inventory : estoque
  Order --> OrderStatus
  style Customer fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Product fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Inventory fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Order fill:#bbf7d0,stroke:#15803d,color:#052e16
  style OrderItem fill:#bbf7d0,stroke:#15803d,color:#052e16
  style OrderStatus fill:#fef9c3,stroke:#a16207,color:#422006
```

### Banco (ER)

```mermaid
erDiagram
  CUSTOMERS ||--o{ ORDERS : faz
  ORDERS ||--|{ ORDER_ITEMS : contem
  PRODUCTS ||--o{ ORDER_ITEMS : vendido_em
  PRODUCTS ||--|| INVENTORY : tem
  CUSTOMERS {
    bigint id PK
    text email UK
  }
  PRODUCTS {
    bigint id PK
    text sku UK
    int price_cents "CHECK > 0"
  }
  INVENTORY {
    bigint product_id PK
    int available "CHECK >= 0"
  }
  ORDERS {
    bigint id PK
    bigint customer_id FK
    text status
  }
  ORDER_ITEMS {
    bigint order_id FK
    bigint product_id FK
    int quantity "CHECK > 0"
  }
```

### Criar pedido sem overselling

```mermaid
sequenceDiagram
  participant A as Conexão A
  participant DB as PostgreSQL
  participant B as Conexão B
  A->>DB: BEGIN
  B->>DB: BEGIN
  A->>DB: SELECT available FROM inventory WHERE product_id = 1 FOR UPDATE
  B->>DB: mesmo SELECT FOR UPDATE (espera o lock)
  A->>DB: UPDATE inventory SET available = available - 1
  A->>DB: INSERT orders e order_items
  A->>DB: COMMIT
  DB-->>B: lock liberado, vê available = 0
  B->>DB: ROLLBACK (sem estoque)
```

### Estrutura de pastas

```text
04-postgres-marketplace-lab/
├── migrations/   001_customers.sql, 002_products.sql ... (só cresce, nunca edita a antiga)
├── seeds/        dados determinísticos para testes e relatórios
├── queries/      catálogo paginado, pedidos, receita (uma consulta por arquivo)
├── tests/        verificações SQL + teste de concorrência com duas conexões
├── docs/         brief, decisões, EXPLAIN antes e depois, checklist
```

## Passo a passo

### Passo 1 · Subir o banco

```sh
docker run --name marketplace-db -e POSTGRES_PASSWORD=dev -p 5433:5432 -d postgres:17
psql postgres://postgres:dev@localhost:5433/postgres -c "CREATE DATABASE marketplace"
```

### Passo 2 · Migrations e seed

1. Escreva `migrations/001_customers.sql` e aplique com `psql -f`.
2. Uma migration por mudança; registre a versão aplicada numa tabela `schema_migrations`.
3. `seeds/seed.sql` com dados fixos (sem `random()`) para o relatório ser comparável.
4. **Pronto quando:** banco vazio + todas as migrations + seed sobe sem erro, duas vezes seguidas.

### Passo 3 · Consultas e paginação

1. Catálogo com paginação por cursor (`WHERE id > $1 ORDER BY id LIMIT 20`).
2. Receita por mês com `date_trunc`.
3. Rode `EXPLAIN (ANALYZE, BUFFERS)` antes e depois de cada índice e guarde em `docs/`.

### Passo 4 · Transação e concorrência

1. Função ou script de criar pedido dentro de `BEGIN … COMMIT` com `FOR UPDATE`.
2. Teste com dois terminais `psql` comprando a última unidade ao mesmo tempo.
3. **Pronto quando:** só um pedido é criado e o estoque nunca fica negativo.

### Passo 5 · Segurança e operação

```sh
psql ... -c "CREATE ROLE app LOGIN PASSWORD 'dev'; GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO app;"
pg_dump -Fc postgres://postgres:dev@localhost:5433/marketplace > backup.dump
pg_restore -d postgres://postgres:dev@localhost:5433/marketplace_restore backup.dump
```

**Pronto quando:** a role da aplicação não consegue `DROP TABLE` e o restore
reproduz o relatório de receita.

## Gate

O projeto só fecha com verificações verdes, concorrência real em duas conexões,
restore demonstrado e defesa oral das decisões. Um schema que funciona apenas
em execução sequencial não passa.

