# Exercício · Agente ReAct feito à mão, depois LangGraph

Escreva um agente que pausa e retoma.

- `avancar(estado, modelo, tools, max_passos)` roda até terminar ou pausar e devolve um **novo** estado. Não altera o recebido.
- O estado tem `{"mensagens": [...], "situacao", "pendente", "passos"}`, e só usa valores que viram JSON. `situacao`: `"rodando"`, `"aguardando"`, `"fim"` ou `"limite"`.
- `modelo(mensagens)` devolve `{"resposta": texto}` ou `{"tool": nome, "args": {...}}`.
- `tools` é `{nome: {"run": função, "sensivel": bool}}`. Resultado entra como `{"papel": "tool", "nome", "conteudo"}`; exceção entra com `"conteudo": "erro: ..."`. A decisão do modelo entra como `{"papel": "assistente", ...}`.
- Tool sensível: não executa. `situacao` `"aguardando"` e `pendente` `{"tool", "args"}`.
- `decidir(estado, aprovado, tools)`: só vale em `"aguardando"`; senão, `ValueError`. Aprovado executa e guarda o resultado; recusado guarda `"conteudo": "recusado pela pessoa"`. Volta para `"rodando"`, sem pendência.
- Cada chamada ao modelo conta um passo. Ao chegar em `max_passos` sem resposta: `"limite"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-react-langgraph
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o processo cair enquanto espera a aprovação, o que precisa estar guardado?
2. `copy.deepcopy(estado)` no começo evita alterar o original.
3. Extraia uma função que executa a tool e devolve a mensagem, para usar em `avancar` e em `decidir`.

## Leve para o projeto

O estado vira uma linha na tabela `agent_runs` da Plateia.
