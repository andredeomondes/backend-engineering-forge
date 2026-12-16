---
id: project-03-java-management-cli
title: Gestão de estoque em Java
status: planned
estimatedHours: 45
unlockAfter: null
---

# Gestão de estoque em Java

**Arquivo (opcional):** projeto em Java, fora da trilha principal desde o [ADR 0007](../../docs/adr/0007-ai-engineer-ts-python.md). Faça se quiser praticar Java e Spring em paralelo.

## Negócio e problema

Uma oficina precisa saber o que entrou, saiu e ficou abaixo do mínimo.

## Stack

Java 21+, Maven e JUnit para concentrar a prática no domínio.

## Requisitos

- Funcionais — Cadastrar itens, registrar movimentações e listar alertas de reposição.
- Não funcionais — Movimentações determinísticas e mensagens de erro legíveis.
- História e tarefa técnica — Como operador, quero retirar peças; modele a regra e valide a entrada da CLI.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  O([Operador da oficina]) --> C[Cadastrar item]
  O --> E[Registrar entrada]
  O --> S[Registrar saída]
  S --> X{Saldo suficiente?}
  X -- não --> R[Recusa e mantém o histórico]
  O --> A[Listar itens abaixo do mínimo]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction LR
  class Item {
    -sku: String
    -name: String
    -minimum: int
    -balance: int
    +apply(Movement m) void
    +isBelowMinimum() boolean
  }
  class Movement {
    <<record>>
    +sku: String
    +type: MovementType
    +quantity: int
    +at: Instant
  }
  class MovementType {
    <<enumeration>>
    IN
    OUT
  }
  class InventoryRepository {
    <<interface>>
    +save(Item item) void
    +findBySku(String sku) Optional~Item~
    +findAll() List~Item~
  }
  class InMemoryInventoryRepository {
    -items: Map~String,Item~
  }
  class InventoryService {
    +register(String sku, String name, int min) Item
    +move(Movement m) Item
    +lowStock() List~Item~
  }
  class InsufficientStockException
  class Cli {
    +main(String[] args) void
  }
  Item "1" --> "0..*" Movement : histórico
  Movement --> MovementType
  InventoryRepository <|.. InMemoryInventoryRepository
  InventoryService --> InventoryRepository
  InventoryService ..> InsufficientStockException : lança
  Cli --> InventoryService
  style Item fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Movement fill:#fef9c3,stroke:#a16207,color:#422006
  style MovementType fill:#fef9c3,stroke:#a16207,color:#422006
  style InventoryRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
  style InMemoryInventoryRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style InventoryService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style InsufficientStockException fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Cli fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Estrutura de pastas (Maven)

```text
estoque/
├── pom.xml
└── src/
    ├── main/java/dev/forge/estoque/
    │   ├── domain/      Item, Movement, MovementType, exceções (regras puras)
    │   ├── repository/  InventoryRepository e a implementação em memória
    │   ├── service/     InventoryService (casos de uso)
    │   └── cli/         Cli: lê comandos, chama o serviço, imprime
    └── test/java/dev/forge/estoque/
        ├── domain/      testes parametrizados de limites
        └── cli/         teste da CLI com entrada simulada
```

## Passo a passo

### Passo 1 · Criar o projeto

```sh
mvn archetype:generate -DgroupId=dev.forge.estoque -DartifactId=estoque -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
cd estoque
git init
```

No `pom.xml`, use Java 21 (`<maven.compiler.release>21</maven.compiler.release>`)
e troque o JUnit 3 do arquétipo por `org.junit.jupiter:junit-jupiter`.

```sh
mvn -q test
```

### Passo 2 · Domínio primeiro

1. Teste: retirar 5 de um saldo 3 lança `InsufficientStockException` e o saldo continua 3.
2. Implemente `Item.apply`. Use `record` para `Movement` (imutável).
3. Teste parametrizado (`@ParameterizedTest`) para 0, negativo e limite exato.

### Passo 3 · Serviço, repositório e CLI

1. `InventoryService` usa a interface; o teste usa a implementação em memória.
2. CLI com comandos `add`, `in`, `out`, `low`; mensagens de erro legíveis.
3. **Pronto quando:** sessão de terminal com sucesso e recusa, e `mvn test` verde.

### Passo 4 · Desafio

Importação CSV com resumo de linhas rejeitadas (SKU repetido, quantidade inválida).

## Marcos

Cadastro → entradas/saídas → relatório e testes.

Entregue cada marco em um PR com um caso de aceitação executável. Demonstre a
mudança e registre uma decisão antes de iniciar o próximo marco.

## Desafio e casos de erro

- Desafio individual — Acrescente importação CSV com resumo de registros rejeitados.
- Casos a verificar — SKU repetido, quantidade inválida e retirada acima do saldo.

## Testes, segurança e ambiente local

- Testes — JUnit parametrizado para limites e teste da CLI com entrada simulada.
- Segurança — Valide entradas e limite caminhos se houver importação.
- Execução local — JDK 21+ e Maven; Docker opcional para execução reproduzível.

## Aceitação e conclusão

- [ ] Retirada rejeitada mantém saldo e histórico; relatório reflete o saldo final.
- [ ] Um ambiente limpo reproduz a execução e os testes documentados.
- [ ] Os casos de erro têm evidência e o estudante defendeu uma decisão sem IA.
- [ ] Artefatos de portfólio foram revisados e a rubrica preenchida.

Use a [rubrica do Forge](../README.md#rubrica-por-projeto) com os requisitos e
critérios acima.

## Entrevista, extensão e portfólio

- Entrevista — Quando Map melhora a busca por SKU?
- Extensão opcional — Persistência em arquivo com recuperação de falha.
- Portfólio — README em inglês, sessão de terminal e resultados do JUnit.

Brief de catálogo. Código inicial, exercícios e testes serão materializados
perto da prática.
