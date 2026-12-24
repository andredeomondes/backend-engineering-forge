import pytest
from exercicio import latencia, memoria_gb, ponto_de_equilibrio, prefixo_comum


def test_cache_melhora_a_primeira_palavra():
    assert latencia(4000, 200, 0, 2000, 50) == pytest.approx((2, 6))
    assert latencia(4000, 200, 3000, 2000, 50) == pytest.approx((0.5, 4.5))


def test_memoria_dos_pesos():
    assert memoria_gb(7, 16) == pytest.approx(14)
    assert memoria_gb(7, 4) == pytest.approx(3.5)


def test_data_no_topo_estraga_o_cache():
    fixo = ["Você", "classifica", "chamados"]
    assert prefixo_comum([fixo + ["a"], fixo + ["b", "c"]]) == 3
    assert prefixo_comum([["10h"] + fixo, ["11h"] + fixo]) == 0
    assert prefixo_comum([]) == 0


def test_quando_a_gpu_empata():
    assert ponto_de_equilibrio(2.0, 0.5) == pytest.approx(4_000_000)
