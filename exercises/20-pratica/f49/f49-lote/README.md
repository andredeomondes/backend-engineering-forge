# Exercício · Trabalho em lote: indexar e avaliar mais barato

Um lote vai agora e volta depois, fora de ordem e às vezes incompleto.

- `montar(itens, maximo)`: `itens` é `[{"id", "texto"}]`. Devolve uma lista de lotes com até `maximo` pedidos `{"custom_id", "texto"}`, na ordem. Cada id tem de 1 a 64 letras sem acento, números, `-` ou `_`. Id inválido ou repetido: `ValueError`.
- `juntar(itens, resultados)`: cada resultado tem `custom_id`, `tipo` e, conforme o caso, `texto` ou `motivo`. Devolve `{"prontos", "repetir", "corrigir"}`:
  - `prontos`: dicionário de id para texto, só com `tipo` `"succeeded"`.
  - `corrigir`: ids com `"errored"` e motivo `"invalid_request"`. Repetir não adianta.
  - `repetir`: ids com outro erro, `"expired"`, `"canceled"` ou **sem resultado**.
  - As listas seguem a ordem de `itens`. Um `custom_id` que não está em `itens`: `ValueError`.
- `decidir(prazo_horas, quantidade, usd_por_item, desconto)`: devolve `{"lote", "economia"}`. `lote` só é verdadeiro com prazo de 24 horas ou mais. A economia é `quantidade * usd_por_item * desconto`, ou `0.0` sem lote.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f49-lote
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que liga cada resposta ao pedido, se a ordem não vale?
2. `re.fullmatch` confere o texto inteiro; `re.match` aceita sobra no fim.
3. Comece por um dicionário de resultados por id e depois percorra `itens`. Quem não aparece no dicionário também precisa de destino.

## Leve para o projeto

Vira o comando que indexa as regras e roda as avaliações da plate.ia de madrugada.
