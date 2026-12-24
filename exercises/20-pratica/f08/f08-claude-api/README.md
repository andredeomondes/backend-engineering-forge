# Exercício · Claude API em TypeScript: mensagens, papéis e tool use (function calling)

Escreva `conversar`, o laço que liga o modelo às suas funções. O cliente é falso, mas usa o mesmo formato da API de mensagens.

- Chama `cliente.criar({ messages, tools })` e guarda a resposta do assistente **inteira** no histórico.
- Se `stop_reason` for `tool_use`, executa **todas** as tools pedidas e devolve os resultados numa única mensagem `user`, com blocos `{ type: "tool_result", tool_use_id, content }`.
- Tool desconhecida ou que lança erro não derruba o laço: devolve o bloco com `is_error: true` e a mensagem.
- Termina quando `stop_reason` for outro valor e devolve o texto. Passou de `maxPassos` chamadas, lança erro.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-claude-api
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quem executa a função: o modelo ou você?
2. O `tool_use_id` precisa ser o mesmo `id` do pedido. Um pedido sem resposta quebra a conversa.
3. `content.filter((b) => b.type === "tool_use")` pode ter mais de um item.

## Leve para o projeto

É o laço que a Plateia vai proteger com validação e permissões.
