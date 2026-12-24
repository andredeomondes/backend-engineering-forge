---
id: project-21-mini-avaliador
title: Avaliador Python
status: planned
trail: true
estimatedHours: 4
unlockAfter: null
---

# Avaliador Python

**Na trilha:** Bloco 1 · sem IA, depois do básico de Python.

## O que você vai construir

Um programa que lê perguntas e respostas, aplica uma rubrica e diz se o conjunto passa.
**Única novidade:** Python com pytest. Nenhum modelo de IA é chamado aqui.

## Tela opcional

O mini é de backend e não pede tela. Se quiser ver a ideia funcionando, siga este desenho.

![Tela opcional](../../docs/telas/mini-avaliador.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  V([Você]) --> C[Escrever casos] --> A[Rodar avaliação]
  A --> R[Ler relatório]
  CI([CI]) --> A
  A -- abaixo do mínimo --> F[Sair com erro]
```

### Modelo

```mermaid
classDiagram
  direction LR
  class Case {
    <<type>>
    +id: str
    +question: str
    +expected_source: str
    +must_include: list
    +should_refuse: bool
  }
  class Answer {
    <<type>>
    +case_id: str
    +text: str
    +sources: list
  }
  class Criterion {
    <<interface>>
    +name: str
    +check(case, answer) bool
  }
  class Report {
    <<type>>
    +passed: int
    +total: int
    +failures: list
    +score() float
  }
  Case "1" --> "0..1" Answer
  Criterion ..> Case : usa
  Criterion ..> Answer : avalia
  Report "1" --> "0..*" Answer : resume
  style Case fill:#fef9c3,stroke:#a16207,color:#422006
  style Answer fill:#fef9c3,stroke:#a16207,color:#422006
  style Criterion fill:#e5e7eb,stroke:#4b5563,color:#111827
  style Report fill:#fef9c3,stroke:#a16207,color:#422006
```

### Rubrica inicial

| Critério | Pergunta de sim ou não |
|---|---|
| Fonte | a resposta cita a fonte esperada? |
| Conteúdo | contém os termos obrigatórios? |
| Recusa | quando não há evidência, ela diz que não sabe? |

### Estrutura de pastas

```text
21-mini-avaliador/
├── pyproject.toml
├── src/avaliador/models.py      dataclasses e validação
├── src/avaliador/criteria.py    um critério por função
├── src/avaliador/cli.py         lê, avalia, imprime e define o código de saída
├── data/cases.jsonl
├── data/answers_good.jsonl
├── data/answers_bad.jsonl       tem erros plantados por você
└── tests/                       critérios, leitura e código de saída
```

## Passo a passo

### Passo 1 · Ambiente (20 min)

```sh
cd projects/21-mini-avaliador
uv sync
uv run pytest
```

### Passo 2 · Critérios (90 min)

`tests/test_criteria.py` traz um caso que passa e um que falha por critério. Faça-os passar
e acrescente um caso seu a cada critério. Depois crie `data/answers_bad.jsonl`.

### Passo 3 · Leitura e relatório (80 min)

Uma linha inválida precisa mostrar o número da linha, sem derrubar a leitura das outras.

### Passo 4 · Linha de corte (50 min)

```sh
uv run avaliador --min-score 0.8 data/answers_bad.jsonl
echo $?
```

O programa sai com 1 quando a nota fica abaixo do mínimo. É isso que fará o CI parar.

## Pronto quando

- [ ] A resposta ruim que você plantou é reprovada pelo critério certo.
- [ ] Duas execuções com os mesmos dados geram o mesmo relatório.
- [ ] O código de saída muda conforme a nota mínima.
- [ ] Você explica por que "contém a palavra" é um critério fraco.

## Como trabalhar

- Todo o código é seu: neste miniprojeto a IA não escreve código. Ela pode explicar um conceito depois da sua tentativa.
- Tente 25 minutos antes de pedir uma pista. As dicas têm 3 níveis: pergunta, direção e exemplo parecido.
- Passou de 1,5 vez o tempo previsto? Reduza o escopo ao critério principal e feche.
- Só abra o próximo miniprojeto depois de fazer a parte "Leve para o TicketAtlas".

## Dicas

1. Qual resposta passaria no critério mesmo estando errada?
2. Cada critério deve funcionar sozinho, sem ler arquivo.
3. `sys.exit(1)` define o código de saída.

## Leve para o TicketAtlas

- O formato dos casos e o relatório viram a base dos evals da plate.ia v2.
- O código de saída entra no CI do TicketAtlas.

## Pergunta de entrevista

"Como você sabe que o avaliador está certo?"

O código inicial e os testes já estão na pasta, e os testes começam falhando.
Só este roteiro já pode ser estudado e desenhado antes de a unidade chegar.
