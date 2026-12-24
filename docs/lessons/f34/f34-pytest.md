# Testes com pytest

> **Pergunta central:** como testo em Python com pouco código e mensagens de falha que explicam o problema?

## Ideia central

O pytest usa o `assert` normal da linguagem. Quando ele falha, mostra os valores dos dois lados, sem precisar de funções especiais. Três recursos cobrem quase tudo: **parametrização** para a mesma regra com várias entradas, **fixtures** para preparar o cenário e `pytest.raises` para erros esperados.

O raciocínio é o mesmo do `node:test`: caminho comum, fronteiras e erros. E o teste precisa falhar quando o código está errado.

## Modelo mental

```mermaid
flowchart LR
  F["fixture · prepara o cenário"] --> T["test_... · age e confere"]
  P["parametrize · uma linha por caso"] --> T
  T --> R{assert}
  R -->|falhou| M[mostra os dois lados]
  F -->|depois do yield| L[limpa]
```

## Na prática

```python
import pytest


@pytest.fixture
def repo(tmp_path):
    repo = Repositorio(tmp_path / "dados.db")
    yield repo
    repo.fechar()          # roda mesmo se o teste falhar


@pytest.mark.parametrize("titulo, valido", [("a", True), ("a" * 80, True), ("a" * 81, False), ("  ", False)])
def test_limites_do_titulo(titulo, valido):
    assert titulo_valido(titulo) is valido


def test_recusa_status_desconhecido():
    with pytest.raises(ValueError, match="status"):
        mudar_status("aberto")
```

1. `tmp_path` dá uma pasta vazia por teste. `monkeypatch` troca variável de ambiente ou função e desfaz no fim.
2. Compare decimais com `pytest.approx(0.3)`.
3. `pytest -k titulo -x` roda só o que casa com o nome e para na primeira falha.

> [!ATENCAO]
> Dentro de `with pytest.raises(...)`, deixe **só** a linha que deve falhar. Se outra lançar o mesmo erro antes, o teste passa pelo motivo errado.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-pytest/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-pytest
```

## Erros comuns

- `pytest.raises(Exception)`: aceita qualquer erro, até um de digitação.
- Fixture que faz coisas demais e esconde o cenário.
- Testes que dependem da ordem.

## Teste-se

1. O que a parte depois do `yield` faz numa fixture?
2. Por que evitar `pytest.raises(Exception)`?
3. Quando usar `parametrize`?

## Para registrar no seu resumo

- `assert` simples, parametrize, fixture e raises.
- Erro específico, com `match`.
- Um teste não depende de outro.

## Gabarito

1. Limpa o cenário, mesmo quando o teste falha.
2. Porque qualquer erro faz o teste passar, inclusive um defeito do próprio teste.
3. Quando a mesma regra vale para várias entradas.
