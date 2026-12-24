import pytest
from exercicio import dividir, escolher_corte, metricas


def test_metricas_e_o_modelo_preguicoso():
    m = metricas([True, True, True, False, False], [True, True, False, True, False])
    assert m == {"precisao": pytest.approx(2 / 3), "recall": pytest.approx(2 / 3), "f1": pytest.approx(2 / 3), "acuracia": pytest.approx(0.6)}
    preguicoso = metricas([True] + [False] * 19, [False] * 20)
    assert (preguicoso["acuracia"], preguicoso["recall"], preguicoso["f1"]) == (0.95, 0, 0)


def test_corte_respeita_o_recall():
    reais, notas = [True, True, False, True, False], [0.9, 0.8, 0.7, 0.4, 0.1]
    assert escolher_corte(reais, notas, 0.6) == 0.8
    assert escolher_corte(reais, notas, 1.0) == 0.4
    assert escolher_corte([False, False], [0.2, 0.3], 0.5) is None


def test_divide_por_grupo():
    itens = [(cliente, n) for cliente in "abcdefghij" for n in range(3)]
    treino, teste = dividir(itens, lambda i: i[0], 0.2, 1)
    assert {i[0] for i in treino}.isdisjoint({i[0] for i in teste})
    assert (len(treino), len(teste)) == (24, 6)
    assert sorted(treino + teste) == itens
    assert dividir(itens, lambda i: i[0], 0.2, 1) == (treino, teste)
