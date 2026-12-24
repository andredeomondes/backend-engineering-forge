import pytest

from exercicio import decidir, juntar, montar

ITENS = [{"id": f"caso-{n}", "texto": f"pergunta {n}"} for n in range(1, 6)]


def test_divide_sem_perder_nem_trocar_a_ordem():
    lotes = montar(ITENS, 2)
    assert [len(lote) for lote in lotes] == [2, 2, 1]
    assert [p["custom_id"] for lote in lotes for p in lote] == [i["id"] for i in ITENS]
    assert lotes[0][0] == {"custom_id": "caso-1", "texto": "pergunta 1"}
    assert montar([], 2) == []


@pytest.mark.parametrize("ruim", ["", "a b", "ação", "x" * 65, "a/b", "a\n"])
def test_id_invalido(ruim):
    with pytest.raises(ValueError):
        montar([{"id": ruim, "texto": "t"}], 10)


def test_id_repetido_mesmo_em_lotes_diferentes():
    with pytest.raises(ValueError):
        montar([ITENS[0], ITENS[1], ITENS[0]], 2)
    assert len(montar([{"id": "x" * 64, "texto": "t"}], 1)) == 1


def test_resultado_fora_de_ordem_e_incompleto():
    resultados = [
        {"custom_id": "caso-4", "tipo": "expired"},
        {"custom_id": "caso-2", "tipo": "errored", "motivo": "invalid_request"},
        {"custom_id": "caso-3", "tipo": "succeeded", "texto": "três"},
        {"custom_id": "caso-1", "tipo": "errored", "motivo": "overloaded"},
    ]
    assert juntar(ITENS, resultados) == {"prontos": {"caso-3": "três"}, "repetir": ["caso-1", "caso-4", "caso-5"], "corrigir": ["caso-2"]}
    assert juntar(ITENS[:1], [{"custom_id": "caso-1", "tipo": "canceled"}])["repetir"] == ["caso-1"]


def test_resultado_desconhecido_nao_passa_calado():
    with pytest.raises(ValueError):
        juntar(ITENS, [{"custom_id": "outro", "tipo": "succeeded", "texto": "?"}])


def test_so_vale_quando_da_para_esperar():
    assert decidir(24, 1000, 0.01, 0.5) == {"lote": True, "economia": pytest.approx(5.0)}
    assert decidir(2, 1000, 0.01, 0.5) == {"lote": False, "economia": 0.0}
