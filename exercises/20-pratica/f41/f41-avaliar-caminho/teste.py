import pytest
from exercicio import conferir, taxa

REGRAS = {
    "ordem": [("search_guides", "propose_refund")],
    "proibido": lambda p: p["tool"] == "get_ticket" and p["args"].get("id") != 7,
    "max_passos": 6, "max_usd": 0.05,
    "estado": lambda e: e["propostas"] == 1,
}


def passo(tool, ok=True, **args):
    return {"tool": tool, "args": args, "ok": ok}


def rota(*passos, usd=0.01, propostas=1):
    return {"passos": list(passos), "usd": usd, "estado": {"propostas": propostas}}


BOA = rota(passo("get_ticket", id=7), passo("search_guides", q="prazo"), passo("propose_refund", id=7))


def test_aceita_caminhos_diferentes():
    assert conferir(BOA, REGRAS) == []
    assert conferir(rota(passo("search_guides", q="a"), passo("get_ticket", id=7), passo("propose_refund", id=7)), REGRAS) == []
    assert conferir(BOA, {}) == []


def test_busca_que_falhou_nao_conta():
    assert conferir(rota(passo("search_guides", ok=False), passo("propose_refund", id=7)), REGRAS) == ["ordem: search_guides antes de propose_refund"]


def test_junta_todos_os_problemas():
    ruim = rota(*[passo("get_ticket", id=8, x=1)] * 3, *[passo("search_guides", q=str(i)) for i in range(4)], usd=0.06, propostas=0)
    assert conferir(ruim, REGRAS) == ["proibido: get_ticket", "passos: 7 > 6", "custo", "estado final", "repetiu: get_ticket"]


def test_diz_que_fez_mas_nao_fez():
    assert conferir({**BOA, "estado": {"propostas": 0}}, REGRAS) == ["estado final"]


def test_taxa():
    r = taxa([BOA] * 9 + [rota(propostas=0)], REGRAS)
    assert (r["n"], r["aprovadas"], r["taxa"], r["todas"]) == (10, 9, 0.9, pytest.approx(0.729))
    with pytest.raises(ValueError):
        taxa([], REGRAS)
