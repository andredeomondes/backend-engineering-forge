# Exercício · Persistência com SQLAlchemy

Escreva o repositório de guias. O teste usa SQLite em memória e **conta as consultas**.

- `Chunk` tem `position` e `body`; um guia apagado leva os trechos junto. `Guide.title` é único.
- `salvar_guia(session, title, textos)`: cria o guia ou, se o título já existir, **substitui** os trechos. Devolve o id.
- `listar_guias(session)`: lista `(title, quantidade de trechos)` por título, em **no máximo 2 consultas**, seja qual for o número de guias.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-sqlalchemy
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quantas consultas acontecem ao ler `guia.chunks` de 50 guias?
2. `selectinload(Guide.chunks)` ou um `JOIN` com `func.count` e `group_by`.
3. Com `cascade="all, delete-orphan"`, trocar a lista `guide.chunks = [...]` apaga os antigos.

## Leve para o projeto

A versão com PostgreSQL e vetores vem na Plateia.
