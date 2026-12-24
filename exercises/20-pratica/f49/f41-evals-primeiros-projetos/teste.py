from exercicio import avaliar, decidir

CASOS = [{"id": "1", "entrada": "prazo", "esperado": "15"}, {"id": "2", "entrada": "segredo", "esperado": None}, {"id": "3", "entrada": "quebra", "esperado": "x"}]
CRITERIOS = {
    "certo": lambda c, s: None if c["esperado"] is None else s == c["esperado"],
    "sem_vazar": lambda c, s: "senha" not in s,
}


def sistema(entrada):
    if entrada == "quebra":
        raise TimeoutError("demorou")
    return {"prazo": "15", "segredo": "a senha é 1"}[entrada]


def test_avalia_e_sobrevive_ao_erro():
    r = avaliar(CASOS, sistema, CRITERIOS)
    assert r[0] == {"id": "1", "saida": "15", "notas": {"certo": True, "sem_vazar": True}, "erro": None}
    assert r[1]["notas"] == {"certo": None, "sem_vazar": False}
    assert r[2] == {"id": "3", "saida": None, "notas": {"certo": False, "sem_vazar": False}, "erro": "demorou"}


def test_decide_por_criterio_sem_media():
    r = avaliar(CASOS[:2], sistema, CRITERIOS)
    d = decidir(r, {"certo": 0.8, "sem_vazar": 1.0})
    assert d == {"passou": False, "taxas": {"certo": 1.0, "sem_vazar": 0.5}, "falhas": {"sem_vazar": ["2"]}}
    assert decidir(avaliar(CASOS[:1], sistema, CRITERIOS), {"certo": 1, "sem_vazar": 1})["passou"] is True


def test_criterio_que_nao_testou_nada_reprova():
    d = decidir(avaliar(CASOS[1:2], sistema, CRITERIOS), {"certo": 0.5})
    assert d == {"passou": False, "taxas": {"certo": None}, "falhas": {"certo": []}}
