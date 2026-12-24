import pytest
from exercicio import relatorio


def p(id_, certos=("c",), proibidos=(), critica=False):
    return {"id": id_, "certos": set(certos), "proibidos": set(proibidos), "critica": critica}


def test_tabela_e_mudancas():
    r = relatorio([p("1"), p("2"), p("3"), p("4", certos=())], {"1": ["c"], "2": ["x", "x", "c"], "3": ["x", "c"], "4": []}, {"1": ["x"], "2": ["c"], "3": ["c"], "4": ["x"]}, 2)
    assert r == {"recall": (pytest.approx(2 / 3), pytest.approx(2 / 3)), "mrr": (0.5, pytest.approx(2 / 3)), "vazamentos": [], "melhoraram": ["2"], "pioraram": ["1"], "decisao": "aceitar"}


def test_critica_e_vazamento_mandam():
    perguntas = [p("1", critica=True), p("2"), p("3")]
    antes = {"1": ["c"], "2": ["x"], "3": ["x"]}
    assert relatorio(perguntas, antes, {"1": ["x"], "2": ["c"], "3": ["c"]}, 5)["decisao"] == "recusar"
    com_proibido = [p("1"), p("2", certos=(), proibidos=("s",))]
    r = relatorio(com_proibido, {"1": ["x"], "2": []}, {"1": ["c"], "2": ["x", "s"]}, 2)
    assert (r["vazamentos"], r["decisao"]) == (["2"], "recusar")
    assert relatorio(com_proibido, {"1": ["x"], "2": []}, {"1": ["c"], "2": ["x", "s"]}, 1)["decisao"] == "aceitar"


def test_sem_ganho_e_dado_faltando():
    iguais = {"1": ["c"]}
    assert relatorio([p("1")], iguais, iguais, 3)["decisao"] == "sem ganho"
    with pytest.raises(ValueError):
        relatorio([p("1"), p("2")], iguais, iguais, 3)
