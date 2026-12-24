# Exercício · Uv, ambientes e dependências

Escreva um conferente de dependências, útil no CI. Os arquivos chegam já lidos, como texto.

- `dependencias(pyproject)`: lê o TOML e devolve um `dict` com `producao` e `dev`, cada um com os **nomes** em ordem alfabética. `dev` vem de `[dependency-groups]`, chave `dev`.
- Normalize os nomes: minúsculas, com `_` e `.` viram `-`. `Psycopg[binary]>=3` vira `psycopg`.
- `faltando_no_lock(pyproject, lock)`: nomes pedidos, de produção e dev, que não aparecem nos blocos `[[package]]` do `uv.lock`.

Depois rode `uv tree` neste exercício e ache quem trouxe `starlette`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-uv-ambientes
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. `tomllib` lê texto ou bytes? E em que versão do Python ele existe?
2. `re.match(r"[A-Za-z0-9._-]+", texto)` pega o nome antes de colchete ou versão.
3. O lock é uma lista de tabelas: `dados["package"]`, cada uma com `name`.

## Leve para o projeto

Rode no CI do serviço Python antes dos testes.
