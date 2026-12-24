# Exercício · Sintaxe, tipos e type hints

Escreva as regras do chamado em Python.

- `Ticket`: dataclass imutável com `id`, `title`, `status` (padrão `"open"`) e `tags` (padrão: tupla vazia).
- `parse_ticket(dados)`: recebe um `dict` e devolve um `Ticket` com o título sem espaços nas pontas. Lança `ValueError` se `title` faltar, não for texto ou ficar fora de 1 a 80. `id` precisa ser inteiro; `True` não vale.
- `contar_por_status(tickets)`: `dict` com a contagem de cada status presente.
- `com_tag(ticket, tag)`: devolve **outro** `Ticket` com a tag no fim, sem repetir.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-sintaxe-tipos
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que `isinstance(True, int)` devolve?
2. `dataclasses.replace` cria uma cópia com um campo trocado.
3. `collections.Counter` conta por você; `dict(Counter(...))` devolve um dicionário comum.

## Leve para o projeto

São os tipos do serviço de IA na Plateia.
