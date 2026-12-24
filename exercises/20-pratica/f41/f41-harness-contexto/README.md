# Exercício · Engenharia de contexto e Harness Engineering

Escreva `montarContexto(mensagens, { orcamento, tokens, resumir })`.

- Cada mensagem: `{ id, tipo, texto, fixo?, toolId? }`. Os tipos são `instrucao`, `usuario`, `assistente`, `tool_pedido` e `tool_resultado`. `tokens(texto)` conta o custo.
- As de `fixo: true` e a de tipo `instrucao` **sempre** entram.
- Do restante, entram as mais **recentes** que couberem. Pare na primeira que não couber: não deixe buracos no meio.
- `tool_pedido` e `tool_resultado` com o mesmo `toolId` são uma unidade: entram ou saem juntos.
- Se algo ficou de fora, inclua **uma** mensagem `{ id: "resumo", tipo: "resumo", texto: resumir(deFora) }` logo depois das instruções. Ela também gasta orçamento.
- A ordem original é mantida. Se nem o obrigatório couber, lance erro.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-harness-contexto
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O custo do resumo depende do que ficou de fora. Como você sabe se ainda cabe?
2. Agrupe primeiro em unidades: uma mensagem ou um par. Depois percorra as unidades de trás para a frente.
3. Depois de escolher, some o resumo; se passar do orçamento, tire a unidade mais antiga escolhida e tente de novo.

## Leve para o projeto

Usado no laço do agente quando a conversa passa de alguns passos.
