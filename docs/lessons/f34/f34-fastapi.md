# API com FastAPI

> **Pergunta central:** como exponho o código Python para a API em TypeScript, com contrato claro e pouco trabalho?

## Ideia central

O FastAPI usa as anotações de tipo como **contrato**. O parâmetro com um modelo Pydantic vira validação do corpo; o tipo de retorno filtra a resposta; e o OpenAPI sai pronto. É o DTO, o pipe e o Swagger do Nest em uma linha.

A injeção de dependência também existe, com `Depends`. No teste, você troca a dependência real por uma falsa, como faz com `overrideProvider`.

## Modelo mental

```mermaid
flowchart LR
  N[API NestJS] -->|"POST /answers + X-Internal-Token"| F[FastAPI]
  F --> V{Pydantic valida}
  V -->|não| E[422]
  V -->|sim| D["Depends: autenticação e buscador"]
  D --> R[Resposta filtrada pelo modelo]
```

## Na prática

```python
from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()


class Pergunta(BaseModel):
    question: str = Field(min_length=3, max_length=500)


def buscador() -> Buscador:
    return Buscador(pool)


@app.post("/answers")
async def responder(pergunta: Pergunta, busca: Buscador = Depends(buscador)) -> Resposta:
    trechos = await busca.procurar(pergunta.question)
    ...
```

1. `async def` para código que espera rede com biblioteca async. Se a biblioteca **bloqueia**, use `def` comum: o FastAPI roda em outra thread.
2. Teste com `TestClient(app)`, sem abrir porta.
3. `app.dependency_overrides[buscador] = lambda: falso` troca a dependência. Limpe depois.
4. O serviço é **interno**: sem porta pública e com um token entre serviços.

> [!ATENCAO]
> `async def` com uma chamada que bloqueia trava o servidor inteiro, não só aquela requisição.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-fastapi/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-fastapi
```

## Erros comuns

- Devolver `dict` sem modelo e vazar campo interno.
- Criar a conexão com o banco dentro de cada rota.
- Expor o serviço de IA direto ao navegador.

## Teste-se

1. O que o tipo de retorno da rota faz?
2. Quando usar `def` em vez de `async def`?
3. Como trocar uma dependência no teste?

## Para registrar no seu resumo

- Anotação é contrato: entrada, saída e OpenAPI.
- `Depends` para banco, autenticação e modelo.
- Serviço interno, com token.

## Gabarito

1. Valida e filtra a resposta, além de documentar o contrato.
2. Quando a rota chama uma biblioteca que bloqueia.
3. Com `app.dependency_overrides`.
