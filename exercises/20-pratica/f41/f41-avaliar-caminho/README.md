# Exercício · Avaliar o caminho do agente: passos, tools e custo, não só a resposta

Escreva o avaliador de trajetórias.

- `conferir(trajetoria, regras)`: a trajetória é `{"passos": [{"tool", "args", "ok"}], "usd", "estado"}`. As regras, todas opcionais:
  - `"ordem": [("a", "b"), ...]`: toda chamada de `b` precisa ter, antes, um `a` **com sucesso**. Problema: `ordem: a antes de b`;
  - `"proibido": função(passo) -> bool`: `proibido: <tool>`, uma vez por tool;
  - `"max_passos"` e `"max_usd"`: `passos: 9 > 6` e `custo`;
  - `"estado": função(estado) -> bool`: `estado final`;
  - repetição: a mesma tool com os mesmos args **3 vezes ou mais** sempre é problema: `repetiu: <tool>`.
  - Devolve a lista de problemas, na ordem acima, com `repetiu` no fim.
- `taxa(tentativas, regras)`: `{"n", "aprovadas", "taxa", "todas"}`. `todas` estima a chance de acertar 3 seguidas: `taxa ** 3`. Sem tentativas, `ValueError`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-avaliar-caminho
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma chamada de `a` que falhou conta como "aconteceu antes"?
2. Percorra os passos uma vez, guardando num conjunto as tools que já deram certo.
3. Para comparar argumentos, use `json.dumps(args, sort_keys=True)`.

## Leve para o projeto

Cada um dos seus 10 ataques e tarefas do Bloco 4 vira um conjunto de regras.
