# Exercício · Model Context Protocol: servidor e cliente

Escreva o núcleo de um servidor MCP: `tratar(mensagem, contexto)`, sem o transporte.

`criarServidor({ nome, versao, tools })` devolve `tratar(texto, usuario)`, que recebe uma linha JSON e devolve o objeto de resposta ou `null`.

- `initialize`: `result` com `protocolVersion` igual à recebida, `capabilities: { tools: {} }` e `serverInfo: { name, version }`.
- Notificação (mensagem **sem** `id`): devolve `null`, sem executar nada.
- `tools/list`: `result.tools` com `name`, `description` e `inputSchema`. Só as tools que o papel do usuário pode usar (`roles`).
- `tools/call`: `params.name` e `params.arguments`. Sucesso: `{ content: [{ type: "text", text }] }`. Se `run` lançar erro: o mesmo formato, com a mensagem e `isError: true`.
- Tool inexistente **ou proibida** para o papel: `error` com código `-32602` e a mesma mensagem nos dois casos.
- Método desconhecido: `-32601`. JSON quebrado: `-32700`, com `id: null`.
- Toda resposta traz `jsonrpc: "2.0"` e o `id` recebido.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-mcp-servidor-cliente
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que um usuário comum descobre se a mensagem da tool proibida for diferente?
2. Escreva duas funções curtas: `ok(id, result)` e `falha(id, code, message)`.
3. `"id" in mensagem` separa pedido de notificação; id `0` é válido.

## Leve para o projeto

Depois use o SDK oficial com as mesmas tools e conecte ao seu agente.
