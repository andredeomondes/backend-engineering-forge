import pytest
from exercicio import comparar, faixa, percentil


def test_percentil_nao_e_media():
    assert percentil([10] * 9 + [1000], 50) == 10
    assert percentil(list(range(1, 101)), 95) == 95


def test_faixa_contem_a_media_encolhe_e_se_repete():
    curta, longa = [0, 1] * 10, [0, 1] * 200
    baixo, alto = faixa(curta, semente=1)
    assert 0.2 < baixo < 0.5 < alto < 0.8
    menor = faixa(longa, semente=1)
    assert menor[1] - menor[0] < (alto - baixo) / 2
    assert faixa(curta, semente=1) == (baixo, alto)


def test_so_afirma_quando_da():
    a = [1] * 36 + [0] * 14
    pouco = comparar(a, [0] * 4 + [1] * 32 + [1] * 6 + [0] * 8)
    assert pouco["diferenca"] == pytest.approx(0.04)
    assert pouco["veredito"] == "inconclusivo"
    muito = [1] * 36 + [1] * 12 + [0] * 2
    assert comparar(a, muito)["veredito"] == "b melhor"
    assert comparar(muito, a)["veredito"] == "a melhor"
    with pytest.raises(ValueError):
        comparar([1], [1, 0])
