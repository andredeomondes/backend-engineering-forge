# Python para quem vem de TypeScript

> **Pergunta central:** o que muda de verdade quando passo de TypeScript para Python?

## Ideia central

Você já sabe programar. O que falta é o vocabulário e algumas diferenças que enganam. Em Python, a **indentação** define o bloco, listas e dicionários têm uma sintaxe própria de transformação (**comprehension**), e as anotações de tipo **não são verificadas na execução**: servem para o editor e para ferramentas como `mypy` ou `pyright`.

É a mesma lição do TypeScript: o tipo ajuda enquanto você escreve, e dado externo precisa ser validado em execução.

## Modelo mental

```mermaid
flowchart LR
  A["JSON de fora"] --> B["dict sem garantia"]
  B --> C{"confere tipos e campos"}
  C -->|certo| D["dataclass com type hints"]
  C -->|errado| E["ValueError com o campo"]
  D --> F["mypy ou editor avisa antes de rodar"]
```


| TypeScript | Python | Atenção |
|---|---|---|
| `const itens = []` | `itens = []` | não existe `const` |
| `itens.map(f)` | `[f(x) for x in itens]` | |
| `itens.filter(p)` | `[x for x in itens if p(x)]` | |
| `obj?.nome ?? "x"` | `obj.get("nome", "x")` | `get` só troca chave **ausente** |
| `===` | `==` para valor, `is` só para `None` | |
| `string \| null` | `str \| None` | |
| `[]` e `0` são *truthy* e *falsy* | `[]`, `{}`, `""`, `0` são todos falsos | |

## Na prática

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class Ticket:
    id: int
    title: str
    status: str = "open"


def open_titles(tickets: list[Ticket]) -> list[str]:
    return [ticket.title for ticket in tickets if ticket.status == "open"]


def total(*valores: float, casas: int = 2) -> float:
    return round(sum(valores), casas)
```

1. `@dataclass` cria construtor, comparação e texto. `frozen=True` impede alteração.
2. O que vem depois de `*` só pode ser passado **pelo nome**: `total(1, 2, casas=1)`.
3. Erros são exceções: `try`, `except TipoDoErro` e `finally`. Nunca use `except:` sem tipo.

> [!ATENCAO]
> Valor padrão mutável é compartilhado entre chamadas. `def f(itens=[])` guarda o que a chamada anterior colocou. Use `itens=None` e crie a lista dentro.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-sintaxe-tipos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-sintaxe-tipos
```

## Erros comuns

- Lista como valor padrão de parâmetro.
- `if not valor` quando `0` ou `""` são válidos: compare com `is None`.
- Achar que a anotação impede um tipo errado.

## Teste-se

1. A anotação `x: int` impede passar um texto?
2. O que há de errado em `def f(itens=[])`?
3. Quando usar `is None`?

## Para registrar no seu resumo

- Comprehension no lugar de `map` e `filter`.
- Tipo é dica; validação é código.
- Nada mutável como valor padrão.

## Gabarito

1. Não. Python não confere na execução; quem avisa é o editor ou o verificador de tipos.
2. A mesma lista é usada em todas as chamadas.
3. Quando `0`, `""` ou lista vazia são valores válidos e só a ausência importa.
