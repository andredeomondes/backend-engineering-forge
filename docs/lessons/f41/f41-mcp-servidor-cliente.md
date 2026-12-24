# Model Context Protocol: servidor e cliente

> **Pergunta central:** como dou as mesmas ferramentas ao meu agente, ao Claude Code e a outro app sem escrever três integrações?

## Ideia central

O **MCP** é um protocolo aberto para ligar aplicações de IA a ferramentas e dados. Você escreve **um servidor** com suas tools, e qualquer cliente compatível as usa. É a ideia da tomada: o padrão fica no meio, e os dois lados evoluem separados.

Por baixo são mensagens **JSON-RPC**. O cliente se apresenta (`initialize`), pergunta o que existe (`tools/list`) e chama (`tools/call`). Escrever isso uma vez à mão tira a mágica; depois, use o SDK oficial.

## Modelo mental

```mermaid
sequenceDiagram
  participant C as Cliente (agente)
  participant S as Seu servidor MCP
  participant A as API do TicketAtlas
  C->>S: initialize
  S-->>C: versão e capacidades
  C->>S: tools/list
  S-->>C: search_guides, get_ticket
  C->>S: tools/call get_ticket {ticketId: 7}
  S->>A: GET /tickets/7 com o token do usuário
  A-->>S: 200 ou 404
  S-->>C: conteúdo, ou isError: true
```

## Na prática

Um servidor oferece três coisas: **tools** (ações que o modelo pede), **resources** (dados que o app lê) e **prompts** (modelos prontos). Comece só com tools de leitura.

**Dois tipos de erro, e a diferença importa:**

- **Erro de protocolo:** método que não existe, pedido malformado. Volta em `error`, com código. O modelo não vê.
- **Erro da tool:** o chamado não existe. Volta em `result`, com `isError: true` e um texto. O modelo **vê** e pode se corrigir.

**Transporte:** `stdio`, para um servidor local iniciado pelo cliente, ou HTTP, para um remoto. No stdio, nada além do protocolo pode ir para o stdout: log vai para o stderr.

**Permissão:** o servidor age com a identidade de quem pediu. Um token único que pode tudo transforma qualquer cliente em administrador.

> [!ATENCAO]
> A descrição de uma tool de terceiros entra no contexto do seu agente. Um servidor malicioso pode esconder instruções ali. Instale só o que você confia e leia as descrições.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f41-mcp-servidor-cliente/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-mcp-servidor-cliente
```

## Erros comuns

- `console.log` em um servidor stdio: quebra o protocolo.
- Devolver erro de tool como erro de protocolo.
- Expor escrita antes de ter aprovação.

## Teste-se

1. O que o MCP padroniza?
2. Qual a diferença entre `error` e `isError`?
3. Por que o log de um servidor stdio vai para stderr?

## Para registrar no seu resumo

- `initialize`, `tools/list`, `tools/call`.
- Erro de protocolo é diferente de erro da tool.
- Identidade de quem pediu.

## Gabarito

1. Como aplicações de IA descobrem e chamam ferramentas e dados.
2. `error` é falha do protocolo; `isError` é falha da ferramenta, que o modelo vê e pode corrigir.
3. Porque o stdout é o canal do protocolo.
