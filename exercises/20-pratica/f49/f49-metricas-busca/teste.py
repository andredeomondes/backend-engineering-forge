import pytest
from exercicio import metricas, tabela


def test_exemplo_da_aula():
    assert metricas(["X", "C1", "Y", "C2", "Z"], {"C1", "C2", "C3"}, 5) == {"recall": pytest.approx(2 / 3), "precision": 0.4, "rr": 0.5}


def test_corte_repetidos_e_vazio():
    assert metricas(["X", "Y", "C"], {"C"}, 2) == {"recall": 0, "precision": 0, "rr": 0}
    assert metricas(["C", "C", "C"], {"C"}, 3) == {"recall": 1, "precision": pytest.approx(1 / 3), "rr": 1}
    assert metricas([], {"C"}, 5)["precision"] == 0
    with pytest.raises(ValueError):
        metricas(["a"], set(), 5)


def test_tabela_por_tipo():
    perguntas = [
        {"texto": "simples", "tipo": "sentido", "certos": {"a"}},
        {"texto": "E-502", "tipo": "codigo", "certos": {"b"}},
        {"texto": "outra", "tipo": "sentido", "certos": {"a"}},
        {"texto": "nada", "tipo": "sem_resposta", "certos": set()},
    ]
    linhas = tabela(perguntas, {"vetor": lambda _: ["a", "x"], "texto": lambda q: ["x", "b"] if q == "E-502" else []}, 2)
    assert [(l["estrategia"], l["tipo"], l["n"], round(l["recall"], 3), round(l["mrr"], 3)) for l in linhas] == [
        ("vetor", "codigo", 1, 0, 0), ("vetor", "sentido", 2, 1, 1), ("vetor", "todas", 3, 0.667, 0.667),
        ("texto", "codigo", 1, 1, 0.5), ("texto", "sentido", 2, 0, 0), ("texto", "todas", 3, 0.333, 0.167)]
