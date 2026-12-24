# Exercício · LangChain: agente com middleware, papel e aprovação

Monte o agente de suporte com `create_agent`. O modelo é falso, então não há custo nem chave.

- `consultar_pedido(pedido)` e `estornar(pedido, centavos)` são tools. Elas chamam o `servico` recebido por `criar_agente` e devolvem texto.
- `criar_agente(modelo, servico, max_chamadas)` devolve o agente com:
  - contexto `Contexto(papel)`;
  - estorno só para `"gestor"`: para os outros, a tool **não roda** e o modelo recebe um texto com `sem permissão`;
  - pausa antes de `estornar`, aceitando só `approve` e `reject`. `consultar_pedido` não pausa;
  - no máximo `max_chamadas` chamadas ao modelo por execução, encerrando sem erro;
  - memória para continuar depois da pausa.
- `perguntar(agente, conversa, texto, papel)` devolve `{"situacao": "aguardando", "pedido": {"tool", "args"}}` ou `{"situacao": "fim", "resposta": texto}`.
- `decidir(agente, conversa, aprovado, papel)` continua a mesma conversa e devolve o mesmo formato.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-langchain
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a tool nem deve rodar sem permissão, o que o middleware devolve no lugar de chamar `handler(request)`?
2. Um `ToolMessage` com o `tool_call_id` do pedido. O papel está em `request.runtime.context`.
3. A pausa aparece em `resultado["__interrupt__"][0].value["action_requests"][0]`; para continuar, use `Command(resume={"decisions": [{"type": "approve"}]})`.

## Leve para o projeto

É a versão com framework do agente da Plateia. Compare as duas em um ADR curto.
