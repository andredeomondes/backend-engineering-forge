---
id: project-01-order-workbench
title: Order Workbench CLI
unlockAfter: js-06
status: planned
trail: true
estimatedHours: 8
prerequisites:
  - js-01
  - js-02
  - js-03
  - js-04
  - js-05
  - js-06
---

# Order Workbench CLI

**Na trilha:** LV1 · JavaScript, logo depois do `js-06`. É o primeiro projeto: regras puras em JS, antes de TypeScript.

Construa uma ferramenta de terminal para importar pedidos em JSON, validar os
dados, calcular totais e gerar um resumo por status. Este projeto conecta as
seis primeiras unidades a um fluxo parecido com um pequeno serviço de backend.

O código de leitura do arquivo e da linha de comando já está preparado porque
Node.js ainda não é o objetivo pedagógico. Seu trabalho está nas regras puras em
`src/order-workbench.js`.

## Liberação

O material está preparado, mas o projeto só começa depois do gate de `js-06`.
Não interrompa a Unidade 5 para iniciá-lo antecipadamente.

## Modelo de entrada

```json
{
  "id": "order-1001",
  "status": "paid",
  "items": [
    { "sku": "BOOK-01", "quantity": 2, "unitPriceInCents": 4590 }
  ]
}
```

Status aceitos: `pending`, `paid` e `cancelled`. Valores monetários usam
centavos inteiros.

## Entregas

- leitura de um arquivo JSON informado pelo usuário;
- validação explícita dos campos de cada pedido;
- relatório por status e valor total;
- mensagens de erro úteis para arquivos e registros inválidos;
- contador de pedidos processados implementado com closure;
- testes para os caminhos felizes e, principalmente, para falhas;
- README com decisões, limitações e instruções de execução.

## Funções a implementar

1. `validateOrder` — retorna erros sem alterar a entrada;
2. `calculateOrderTotal` — calcula o total em centavos;
3. `createProcessingCounter` — mantém contagem privada com closure;
4. `summarizeOrders` — agrupa quantidade e valor por status;
5. `processOrders` — separa registros válidos e inválidos.

## Como trabalhar

```bash
npm run test:project-01
npm run project:01 -- projects/01-order-workbench-cli/fixtures/valid-orders.json
```

Comece por um único teste. Não tente implementar todas as funções na mesma
sessão. As dicas estão em `hints.md` e a checklist em
`docs/acceptance-checklist.md`.

Materiais preparados:

- [`docs/study-guide.md`](docs/study-guide.md) — roteiro de oito aulas práticas;
- [`exercises.md`](exercises.md) — exercícios de preparação, debugging e extensão;
- [`hints.md`](hints.md) — três níveis de ajuda progressiva;
- [`docs/acceptance-checklist.md`](docs/acceptance-checklist.md) — evidências do gate.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  O([Operador]) --> I[Importar arquivo JSON de pedidos]
  I --> V[Validar cada pedido]
  V --> S[Ver resumo por status]
  V --> E[Ver lista de pedidos inválidos e o motivo]
```

### Modelo de domínio (UML de classes)

Em JavaScript não há classes obrigatórias: aqui elas descrevem a **forma dos
objetos** e as funções que agem sobre eles.

```mermaid
classDiagram
  direction LR
  class Order {
    +id: String
    +status: OrderStatus
    +items: OrderItem[]
  }
  class OrderItem {
    +sku: String
    +quantity: int
    +unitPriceInCents: int
  }
  class OrderStatus {
    <<enumeration>>
    pending
    paid
    cancelled
  }
  class ValidationResult {
    +valid: boolean
    +errors: String[]
  }
  class StatusSummary {
    +count: int
    +totalInCents: int
  }
  class ProcessingCounter {
    <<closure>>
    -count: int
    +increment() int
    +current() int
  }
  class orderWorkbench {
    <<module>>
    +validateOrder(order) ValidationResult
    +calculateOrderTotal(order) int
    +createProcessingCounter() ProcessingCounter
    +summarizeOrders(orders) Map
    +processOrders(raw) Report
  }
  Order "1" *-- "1..*" OrderItem : itens
  Order --> OrderStatus
  orderWorkbench ..> Order : lê sem alterar
  orderWorkbench ..> ValidationResult : produz
  orderWorkbench ..> StatusSummary : agrega
  orderWorkbench ..> ProcessingCounter : cria
  style Order fill:#bbf7d0,stroke:#15803d,color:#052e16
  style OrderItem fill:#bbf7d0,stroke:#15803d,color:#052e16
  style OrderStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style ValidationResult fill:#bbf7d0,stroke:#15803d,color:#052e16
  style StatusSummary fill:#bbf7d0,stroke:#15803d,color:#052e16
  style ProcessingCounter fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style orderWorkbench fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Fluxo

```mermaid
flowchart LR
  F[(arquivo .json)] --> CLI[src/cli.js · lê o arquivo]
  CLI --> P[processOrders]
  P --> V{validateOrder}
  V -- válido --> T[calculateOrderTotal] --> S[summarizeOrders]
  V -- inválido --> X[lista de erros]
  S --> R[relatório no terminal]
  X --> R
```

### Estrutura de pastas

```text
01-order-workbench-cli/
├── src/cli.js               já pronto: lê o arquivo e imprime o relatório
├── src/order-workbench.js   suas 5 funções puras (é aqui que você trabalha)
├── tests/order-workbench.test.js   testes de aceitação (começam falhando)
├── fixtures/                pedidos válidos e inválidos para testar
├── docs/                    roteiro de estudo e checklist do gate
├── exercises.md  hints.md   preparação e dicas por nível
```

## Passo a passo

### Passo 1 · Rodar o que já existe

```sh
npm run test:project-01
npm run project:01 -- projects/01-order-workbench-cli/fixtures/valid-orders.json
```

Os testes falham de propósito. Leia o primeiro que falha e o arquivo
`fixtures/valid-orders.json` para ver a forma real dos dados.

### Passo 2 · Uma função por sessão, na ordem

| # | Função | Comece pelo teste | Pronto quando |
|---|---|---|---|
| 1 | `validateOrder` | pedido sem `id`, `quantity` 0, preço com vírgula | devolve todos os erros e não altera a entrada |
| 2 | `calculateOrderTotal` | 2 × 4590 = 9180 | soma em centavos inteiros |
| 3 | `createProcessingCounter` | dois contadores independentes | a contagem é privada (closure) |
| 4 | `summarizeOrders` | três status, um vazio | quantidade e total por status |
| 5 | `processOrders` | arquivo misto | separa válidos e inválidos com o motivo |

### Passo 3 · Fechar o gate

1. Rode os dois fixtures e guarde a saída.
2. Faça três commits pequenos, um por função ou correção.
3. Escreva a retrospectiva em `notes/project-retrospectives/`.
4. Explique em voz alta o fluxo da tabela acima sem olhar o código.

## Gate

- suíte de testes verde;
- nenhuma mutação acidental dos dados importados;
- pelo menos três cenários de falha cobertos;
- entrada original preservada;
- nenhuma operação monetária com ponto flutuante;
- retrospectiva registrada em `notes/project-retrospectives/`;
- explicação oral do fluxo completo sem consultar o código.

## Evidências

- saída da suíte de testes;
- exemplo de execução válido e inválido;
- pelo menos três commits pequenos;
- explicação de onde closures, arrays e objetos aparecem;
- retrospectiva e lista de limitações.

## Pós-entrega: repo próprio

Quando o gate acima fechar, extrair esta pasta para um repositório GitHub
isolado (portfólio), mantendo cópia aqui também. Decidido em 2026-08-04.
