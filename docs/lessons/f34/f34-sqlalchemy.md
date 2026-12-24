# Persistência com SQLAlchemy

> **Pergunta central:** quando vale usar um ORM em Python, e como ele não vira uma caixa-preta?

## Ideia central

O SQLAlchemy tem duas camadas. O **Core** monta SQL com segurança; o **ORM** liga classes a tabelas e acompanha o que mudou numa **sessão**. Você ganha produtividade, mas precisa saber quando ele vai ao banco.

A sessão é uma unidade de trabalho: junta mudanças e envia tudo no `commit`. Pense nela como a transação da plate.ia, com um caderno de anotações.

## Modelo mental

```mermaid
erDiagram
  GUIDE ||--o{ CHUNK : "dividido em"
  GUIDE {
    int id PK
    text title UK
  }
  CHUNK {
    int id PK
    int guide_id FK
    int position
    text body
  }
```

## Na prática

```python
class Guide(Base):
    __tablename__ = "guides"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(unique=True)
    chunks: Mapped[list["Chunk"]] = relationship(back_populates="guide", cascade="all, delete-orphan")


with Session(engine) as session, session.begin():     # commit no fim, rollback se der erro
    guias = session.scalars(select(Guide).options(selectinload(Guide.chunks))).all()
```

**O problema N+1** aparece aqui de novo: ler `guia.chunks` dentro de um laço faz uma consulta por guia. `selectinload` busca todos os filhos em uma consulta só. Ligue `echo=True` e conte.

| Use o ORM para | Use SQL direto para |
|---|---|
| CRUD e relações simples | relatórios, busca vetorial, `ON CONFLICT` |

> [!DICA]
> Migrations ficam com o Alembic. `create_all` serve para teste, não para produção.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-sqlalchemy/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-sqlalchemy
```

## Erros comuns

- Uma sessão global para o servidor inteiro.
- Laço que dispara uma consulta por item.
- Montar SQL com f-string: use `text("... :id")` com parâmetros.

## Teste-se

1. O que a sessão faz?
2. Como evitar o N+1?
3. Quando preferir SQL direto?

## Para registrar no seu resumo

- Sessão curta, uma por requisição.
- `selectinload` contra o N+1.
- SQL direto quando for mais claro.

## Gabarito

1. Acompanha as mudanças e as envia juntas numa transação.
2. Carregar as relações junto, com `selectinload`.
3. Em consultas complexas ou recursos específicos do banco.
