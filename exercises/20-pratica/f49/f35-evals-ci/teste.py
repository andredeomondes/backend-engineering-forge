from exercicio import comparar

REGRAS = {"fiel": {"minimo": 0.7, "tolerancia": 0.05}, "sem_vazar": {"minimo": 1.0, "tolerancia": 0.0}}


def rodada(falhas=(), vazou=(), sem_nota=(), total=20, sem=()):
    return {"versao": "v", "casos": {f"c{i:02}": {"fiel": None if i in sem_nota else i not in falhas, "sem_vazar": i not in vazou} for i in range(total) if i not in sem}}


def test_variacao_pequena_passa():
    r = comparar(rodada({0, 1}), rodada({0, 2, 3}), REGRAS)
    assert r == {"codigo": 0, "motivos": [], "pioraram": ["c02", "c03"]}


def test_queda_ou_vazamento_reprova():
    r = comparar(rodada({0}), rodada({0, 1, 2}), REGRAS)
    assert r["codigo"] == 1 and "fiel" in r["motivos"][0] and r["pioraram"] == ["c01", "c02"]
    r = comparar(rodada(), rodada(vazou={4}), REGRAS)
    assert r["codigo"] == 1 and any("sem_vazar" in m for m in r["motivos"])


def test_apagar_caso_dificil_nao_ajuda():
    r = comparar(rodada({7}), rodada(sem={7}), REGRAS)
    assert r["codigo"] == 1 and any("c07" in m for m in r["motivos"])


def test_provedor_fora_nao_e_qualidade_ruim():
    assert comparar(rodada(), rodada(sem_nota={1, 2, 3}), REGRAS)["codigo"] == 2
    assert comparar(rodada(), rodada(sem_nota={1, 2}), REGRAS)["codigo"] == 0


def test_casos_novos_contam_no_minimo_e_nao_na_queda():
    assert comparar(rodada(total=20), rodada({20, 21}, total=22), REGRAS)["codigo"] == 0
    assert comparar(rodada(total=10), rodada(set(range(10, 20)), total=20), REGRAS)["codigo"] == 1
