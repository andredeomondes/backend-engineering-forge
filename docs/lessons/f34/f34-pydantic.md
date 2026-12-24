# Validação com Pydantic

> **Pergunta central:** como transformo um JSON qualquer em um objeto Python em que eu possa confiar?

## Ideia central

O Pydantic é o Zod do Python: você descreve o formato com uma classe, e ele valida **em execução**. O que passa vira um objeto com tipos de verdade; o que não passa gera um erro que diz qual campo falhou e por quê.

Ele tenta converter: `"5"` vira `5` num campo inteiro. É prático em formulário e perigoso em contrato. O modo **estrito** desliga a conversão.

## Modelo mental

```mermaid
flowchart LR
  J[JSON externo] --> V{model_validate}
  V -->|ok| O[Objeto com tipos]
  V -->|erro| E["ValidationError: campo, motivo e valor"]
  O --> D[model_dump para responder]
```

## Na prática

```python
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, field_validator


class Resumo(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    summary: str = Field(min_length=1, max_length=200)
    priority: Literal["low", "normal", "high"]
    tags: list[str] = Field(default_factory=list, max_length=5)

    @field_validator("tags")
    @classmethod
    def sem_repetidas(cls, tags: list[str]) -> list[str]:
        return list(dict.fromkeys(tag.lower() for tag in tags))


resumo = Resumo.model_validate_json(texto_do_modelo)
```

1. `extra="forbid"` recusa campo desconhecido. O padrão é **ignorar em silêncio**.
2. `model_validator(mode="after")` compara campos entre si.
3. `Resumo.model_json_schema()` gera o schema que você envia ao LLM: um lugar só para a regra.
4. `error.errors()` traz a lista estruturada, boa para uma resposta 422.

> [!ATENCAO]
> Não devolva o erro inteiro ao cliente: ele inclui o valor recebido, que pode ter dado pessoal.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-pydantic/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-pydantic
```

## Erros comuns

- Confiar no padrão e não perceber que um campo com nome errado foi ignorado.
- Validar na entrada e montar `dict` à mão dali em diante.
- Escrever o schema do LLM separado do modelo.

## Teste-se

1. O que acontece com um campo desconhecido por padrão?
2. Quando usar o modo estrito?
3. Por que gerar o JSON Schema a partir da classe?

## Para registrar no seu resumo

- Descrever, validar e só então usar.
- `extra="forbid"` em contrato.
- O mesmo modelo valida e gera o schema.

## Gabarito

1. É ignorado sem aviso; `extra="forbid"` faz virar erro.
2. Quando a conversão automática esconderia um erro de contrato.
3. Para a regra existir em um lugar só.
