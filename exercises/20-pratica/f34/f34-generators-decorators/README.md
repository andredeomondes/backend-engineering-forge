# Exercício · Iteradores, generators, decorators e context managers

Escreva três peças usadas na ingestão.

- `em_lotes(itens, tamanho)`: generator de listas com até `tamanho` itens. Aceita qualquer iterável, até infinito, e lê **só o necessário**. Tamanho menor que 1 lança `ValueError` **na chamada**, não no primeiro `next`.
- `repetir(vezes, erros)`: decorator que tenta de novo só nos tipos de `erros`, até `vezes` no total, e lança a última falha. Preserva o nome da função.
- `transacao(db)`: context manager. Chama `db.begin()`, entrega `db`, chama `db.commit()` no sucesso ou `db.rollback()` no erro, que continua subindo.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-generators-decorators
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a função tem `yield` no corpo, quando o `if` da primeira linha roda?
2. Valide numa função comum e devolva um generator interno.
3. `itertools.islice(iterador, tamanho)` pega os próximos sem consumir o resto.

## Leve para o projeto

Lotes e repetição entram na ingestão; a transação, na gravação dos trechos.
