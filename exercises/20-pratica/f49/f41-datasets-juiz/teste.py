import pytest
from exercicio import calibrar, duelo, kappa


def test_kappa_desconta_o_acaso():
    assert kappa([True, False, True, False], [True, False, True, False]) == 1
    assert kappa([True] * 9 + [False], [True] * 10) == pytest.approx(0)
    assert kappa([True, True, False, False], [True, False, False, False]) == pytest.approx(0.5)
    assert kappa([True, True], [True, True]) == 1
    for ruim in [([], []), ([True], [True, False])]:
        with pytest.raises(ValueError):
            kappa(*ruim)


def test_calibracao_olha_as_ruins_aprovadas():
    humano = [True] * 20 + [False] * 20
    bom = calibrar(humano, [True] * 19 + [False] + [False] * 19 + [True])
    assert (bom["confiavel"], bom["ruins_aprovadas"]) == (True, 0.05)
    generoso = calibrar(humano, [True] * 20 + [False] * 16 + [True] * 4)
    assert generoso["kappa"] >= 0.6 and generoso["confiavel"] is False


def test_amostra_sem_ruins_nao_calibra():
    r = calibrar([True] * 10, [True] * 10)
    assert (r["ruins_aprovadas"], r["confiavel"]) == (None, False)


def test_duelo_nas_duas_ordens():
    maior = lambda _, x, y: 1 if len(x) > len(y) else 2
    assert duelo("?", "resposta longa", "curta", maior) == "a"
    assert duelo("?", "curta", "resposta longa", maior) == "b"
    assert duelo("?", "x", "y", lambda *_: 1) == "empate"
