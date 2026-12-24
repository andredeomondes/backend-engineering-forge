import pytest
from exercicio import buscar, rrf


def test_quem_aparece_nas_duas_sobe():
    resultado = rrf([["B", "A", "C"], ["C", "B", "D"]])
    assert [id_ for id_, _ in resultado] == ["B", "C", "A", "D"]
    assert dict(resultado)["B"] == pytest.approx(1 / 61 + 1 / 62)


def test_empate_e_repetido():
    assert [i for i, _ in rrf([["z"], ["a"]])] == ["a", "z"]
    assert dict(rrf([["a", "a", "b"]]))["b"] == pytest.approx(1 / 62)
    assert dict(rrf([["a", "a"]]))["a"] == pytest.approx(1 / 61)


def fonte(ids, chamadas):
    def busca(*args):
        chamadas.append(args)
        if isinstance(ids, Exception):
            raise ids
        return ids
    return busca


def test_busca_passa_a_permissao_para_as_duas():
    chamadas = []
    ids, avisos = buscar("E-502", "agent", fonte(["a", "b"], chamadas), fonte(["b", "c"], chamadas), 2)
    assert (ids, avisos) == (["b", "a"], [])
    assert chamadas == [("E-502", "agent", 8)] * 2


def test_uma_fora_do_ar_nao_para_a_busca():
    assert buscar("x", "agent", fonte(RuntimeError("fora"), []), fonte(["b"], []), 5) == (["b"], ["vetorial indisponível"])
    assert buscar("x", "agent", fonte(["a"], []), fonte(RuntimeError("fora"), []), 5) == (["a"], ["textual indisponível"])
    with pytest.raises(RuntimeError, match="primeiro"):
        buscar("x", "agent", fonte(RuntimeError("primeiro"), []), fonte(RuntimeError("segundo"), []))
