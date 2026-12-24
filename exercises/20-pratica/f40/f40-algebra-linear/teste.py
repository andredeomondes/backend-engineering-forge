import pytest
from exercicio import cosseno, multiplicar, ordenar, produto


def test_produto_e_matriz():
    assert produto([3, 4], [6, 8]) == 50
    assert multiplicar([[1, 0], [0, 2], [1, 1]], [5, 7]) == [5, 14, 12]
    with pytest.raises(ValueError):
        produto([1], [1, 2])


def test_cosseno_olha_so_a_direcao():
    assert cosseno([3, 4], [6, 8]) == pytest.approx(1)
    assert cosseno([1, 1], [1, 0]) == pytest.approx(0.70710678)
    assert cosseno([1, 0], [-2, 0]) == pytest.approx(-1)
    assert cosseno([0, 0], [1, 2]) == 0


def test_ordena_por_direcao_com_desempate():
    trechos = {"rede": [50, 50], "senha": [2, 0], "acesso": [4, 0], "papel": [0, 9]}
    assert ordenar([1, 0], trechos) == ["acesso", "senha", "rede", "papel"]
