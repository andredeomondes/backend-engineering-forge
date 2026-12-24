import pytest
from exercicio import escolher, resumir


def linhas(modelo, certos, ms=100, usd=0.01, invalidos=0, n=10):
    return [{"modelo": modelo, "caso": i, "certo": i < certos, "valido": i >= invalidos, "ms": ms, "usd": usd} for i in range(n)]


def test_resume_e_cobra_pelos_erros():
    r = resumir(linhas("a", 5) + linhas("b", 10, invalidos=2))
    assert r["a"] == {"acerto": 0.5, "invalidos": 0, "p95": 100, "usd_por_acerto": pytest.approx(0.02), "n": 10}
    assert (r["b"]["acerto"], r["b"]["invalidos"]) == (0.8, 0.2)
    assert resumir(linhas("a", 0))["a"]["usd_por_acerto"] is None


def test_elimina_antes_de_olhar_o_preco():
    resumo = resumir(linhas("barato", 6, usd=0.001) + linhas("lento", 10, ms=9000, usd=0.002) + linhas("bom", 9, usd=0.01) + linhas("caro", 10, usd=0.05))
    minimos = {"acerto": 0.9, "p95": 2000, "invalidos": 0.05}
    assert escolher(resumo, minimos) == ("bom", {"barato": ["acerto"], "lento": ["p95"]})
    assert escolher(resumo, {**minimos, "p95": 10})[0] is None


def test_recusa_comparacao_injusta():
    with pytest.raises(ValueError):
        resumir(linhas("a", 5) + linhas("b", 5, n=9))
