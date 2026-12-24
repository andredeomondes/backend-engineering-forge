import pytest
from exercicio import gradiente, perda, treinar

DADOS = [(0, 1), (1, 3), (2, 5), (3, 7)]


def test_perda():
    assert perda(2, 1, DADOS) == 0
    assert perda(0, 0, [(3, 6)]) == 36


def test_gradiente_confere_com_a_diferenca():
    h = 1e-5
    for p, v in [(0, 0), (1.5, -2)]:
        esperado = ((perda(p + h, v, DADOS) - perda(p - h, v, DADOS)) / (2 * h), (perda(p, v + h, DADOS) - perda(p, v - h, DADOS)) / (2 * h))
        assert gradiente(p, v, DADOS) == pytest.approx(esperado, abs=1e-4)


def test_aprende_a_reta():
    peso, vies, historico = treinar(DADOS, 0.1, 500)
    assert (peso, vies) == pytest.approx((2, 1), abs=1e-3)
    assert historico[0] == perda(0, 0, DADOS)
    assert historico[-1] < historico[10] < historico[0]
    assert len(historico) == 500
