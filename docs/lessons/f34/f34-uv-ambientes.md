# uv, ambientes e dependências

> **Pergunta central:** como garanto que o projeto Python roda igual no meu computador, no CI e na imagem?

## Ideia central

Cada projeto Python precisa do **próprio ambiente**: uma pasta com o interpretador e as bibliotecas daquele projeto. Instalar tudo no Python do sistema faz um projeto quebrar o outro.

O **uv** junta em uma ferramenta o que antes eram várias: escolhe a versão do Python, cria o ambiente, resolve dependências e grava as versões exatas em `uv.lock`. A lógica é a do npm, com outros nomes.

## Modelo mental

```mermaid
flowchart LR
  P["pyproject.toml: o que eu pedi"] -->|uv lock| L["uv.lock: versões exatas"]
  L -->|uv sync| V[".venv: só deste projeto"]
  V -->|uv run| R["seu programa e o pytest"]
```


| npm | uv | Papel |
|---|---|---|
| `package.json` | `pyproject.toml` | o que o projeto pede |
| `package-lock.json` | `uv.lock` | versões exatas |
| `node_modules/` | `.venv/` | o que foi instalado, fora do Git |
| `npm ci` | `uv sync --locked` | instala exatamente o que está no lock |
| `npm run teste` | `uv run pytest` | roda dentro do ambiente |

## Na prática

```sh
uv init servico-ia
cd servico-ia
uv add fastapi pydantic          # dependências de produção
uv add --dev pytest ruff         # só para desenvolver
uv run pytest
uv lock --check                  # falha se o lock estiver velho
```

1. `uv run` cria e atualiza o ambiente sozinho: não é preciso "ativar" nada.
2. O `pyproject.toml` e o `uv.lock` vão para o Git; a pasta `.venv` não.
3. Na imagem Docker, copie primeiro os dois arquivos e rode `uv sync --locked --no-dev`. Depois copie o código. É a mesma ideia de cache do `npm ci`.

> [!DICA]
> Biblioteca publicada pede faixas largas, para conviver com outras. Aplicação confia no lock.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-uv-ambientes/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-uv-ambientes
```

## Erros comuns

- Usar `pip install` fora do ambiente e não entender por que o CI falha.
- Versionar `.venv`.
- Atualizar o `pyproject.toml` à mão e esquecer o lock.

## Teste-se

1. Para que serve o ambiente virtual?
2. Qual a diferença entre `pyproject.toml` e `uv.lock`?
3. Por que copiar os dois arquivos antes do código na imagem?

## Para registrar no seu resumo

- Um ambiente por projeto.
- Lock no Git, `.venv` fora.
- `--locked` no CI e na imagem.

## Gabarito

1. Para isolar as bibliotecas de cada projeto.
2. O primeiro diz as faixas pedidas; o segundo grava as versões exatas escolhidas.
3. Para reaproveitar a camada de dependências quando só o código muda.
