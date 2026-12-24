# Exercício · Cache de IA: exato, de prompt e semântico, sem resposta velha

Escreva `CacheSemantico(embutir, limite, validade, relogio)` e a medida do limite. `embutir(texto)` devolve uma lista de números; `relogio()`, segundos.

- `guardar(evento_id, versao, pergunta, resposta, publica, absteve)` devolve `True` só se guardou: precisa ser pública e não ser abstenção.
- `buscar(evento_id, versao, pergunta)` devolve `{"resposta", "tipo"}` ou `None`.
  - Só entradas do mesmo evento **e** da mesma versão, com `relogio() - guardada_em < validade`.
  - `"exato"`: a pergunta normalizada é igual (minúsculas, espaços juntos, sem `?`, `!` e `.` no fim). Não chama `embutir`.
  - `"semantico"`: a entrada com maior cosseno, se for `>= limite`. Vetor nulo tem cosseno 0.
- `medir(pares, embutir, limites)`: `pares` é `[{"a", "b", "mesma"}]`. Devolve, para cada limite, `{"limite", "economia", "trocas"}`: a fração dos pares iguais que passam e a **quantidade** de pares diferentes que passam por engano. Sem pares iguais, a economia é `0.0`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f55-cache-semantico
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Qual dos dois números, economia ou trocas, você aceita que piore?
2. Procure o exato em todas as entradas válidas antes de calcular qualquer vetor.
3. Guarde o vetor junto da entrada, para `buscar` só embutir a pergunta nova.

## Leve para o projeto

Fica na frente do modelo no serviço de IA. Leve a tabela de `medir` para o ADR do cache.
