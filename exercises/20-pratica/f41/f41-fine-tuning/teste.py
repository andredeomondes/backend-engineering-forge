import pytest
from exercicio import preparar


def ex(entrada, saida="normal"):
    return {"entrada": entrada, "saida": saida}


BONS = [ex(f"chamado {i}") for i in range(20)]


def test_descarta_com_o_motivo():
    ruins = [ex("  "), ex("fale com ana@x.dev"), ex("oi", "CPF 123.456.789-00"), ex("Sem Rede", "high"), ex("sem  rede", "low"), ex("Chamado 1 ")]
    r = preparar(BONS + ruins, 0.2, 1)
    assert r["descartados"] == [(20, "vazio"), (21, "dado pessoal"), (22, "dado pessoal"), (23, "contradição"), (24, "contradição"), (25, "duplicado")]


def test_separa_sem_repetir_e_de_forma_estavel():
    r = preparar(BONS, 0.2, 1)
    assert (len(r["treino"]), len(r["validacao"])) == (16, 4)
    assert not [e for e in r["validacao"] if e in r["treino"]]
    assert r["treino"] == [e for e in BONS if e in r["treino"]]
    assert preparar(BONS, 0.2, 1) == r
    assert len(preparar(BONS, 0.001, 1)["validacao"]) == 1


def test_poucos_exemplos_nao_servem():
    with pytest.raises(ValueError):
        preparar(BONS[:9], 0.2, 1)
