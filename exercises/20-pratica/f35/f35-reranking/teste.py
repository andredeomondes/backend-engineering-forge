import copy

import pytest
from exercicio import reordenar, vale_a_pena

CANDIDATOS = [{"id": i, "text": t} for i, t in [("a", "impressora"), ("b", "prazo 15 dias"), ("c", "prazo"), ("d", "toner")]]
NOTAS = {"impressora": 0.1, "prazo 15 dias": 0.9, "prazo": 0.6, "toner": 0.1}


def pontuar(_, textos):
    return [NOTAS[t] for t in textos]


def test_reordena_corta_e_nao_altera():
    antes = copy.deepcopy(CANDIDATOS)
    escolhidos, aviso = reordenar("qual o prazo?", CANDIDATOS, pontuar, 3, 0.5)
    assert ([c["id"] for c in escolhidos], aviso) == (["b", "c"], None)
    assert escolhidos[0]["score"] == 0.9
    assert CANDIDATOS == antes
    assert [c["id"] for c in reordenar("x", CANDIDATOS, pontuar, 4, 0)[0]] == ["b", "c", "a", "d"]


def test_falha_do_reranker_mantem_a_busca():
    def quebra(*_):
        raise TimeoutError
    for ruim in (quebra, lambda *_: [0.5]):
        escolhidos, aviso = reordenar("x", CANDIDATOS, ruim, 2, 0.5)
        assert ([c["id"] for c in escolhidos], aviso) == (["a", "b"], "rerank indisponível")


def test_sem_candidatos_nao_gasta():
    chamadas = []
    assert reordenar("x", [], lambda *a: chamadas.append(a), 3, 0) == ([], None)
    assert chamadas == []


def test_ganho_maximo():
    assert vale_a_pena([1, 3, 12, 28, None], 5, 30) == pytest.approx(0.4)
    assert vale_a_pena([1, 2, None], 5, 30) == 0
