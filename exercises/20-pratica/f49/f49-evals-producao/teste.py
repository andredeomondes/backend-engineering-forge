from exercicio import amostrar, decidir, novos_casos, versao

PESSOAS = [f"u{i}" for i in range(4000)]


def nota(n, grave=False):
    return {"nota": n, "grave": grave}


def test_sorteio_estavel_e_perto_do_pedido():
    novas = [p for p in PESSOAS if versao(p, 10) == "nova"]
    assert 300 < len(novas) < 500
    assert novas == [p for p in PESSOAS if versao(p, 10) == "nova"]
    assert {versao(p, 0) for p in PESSOAS} == {"atual"} and {versao(p, 100) for p in PESSOAS} == {"nova"}


def test_aumentar_nao_tira_ninguem_da_nova():
    antes = {p for p in PESSOAS if versao(p, 10) == "nova"}
    assert antes < {p for p in PESSOAS if versao(p, 50) == "nova"}


def test_amostra_nao_acompanha_o_canario():
    escolhidas = [p for p in PESSOAS if amostrar(p, 0.25)]
    assert 850 < len(escolhidas) < 1150
    novas = [p for p in escolhidas if versao(p, 50) == "nova"]
    assert 0.4 < len(novas) / len(escolhidas) < 0.6


def test_decisao():
    boa, ruim = [nota(0.8)] * 50, [nota(0.6)] * 50
    assert decidir(boa, ruim, 30, 0.05) == "voltar"
    assert decidir(boa, [nota(0.9)] * 50, 30, 0.05) == "aumentar"
    assert decidir(boa, [nota(0.7)] * 50, 30, 0.1) == "aumentar"
    assert decidir(boa, [nota(0.1)] * 5, 30, 0.05) == "esperar"
    assert decidir([], [], 0, 0.05) == "esperar"


def test_uma_falha_grave_derruba():
    assert decidir([nota(0.5)] * 50, [nota(1)] * 60 + [nota(1, True)], 30, 0.05) == "voltar"
    assert decidir([], [nota(1, True)], 30, 0.05) == "voltar"


def test_caso_ruim_vira_teste():
    registros = [{"pergunta": " Qual o prazo? ", "util": False}, {"pergunta": "qual o prazo?", "util": False}, {"pergunta": "Ok?", "util": True}, {"pergunta": "Já existe", "util": False}, {"pergunta": "Sem voto", "util": None}]
    assert novos_casos(registros, ["já existe"]) == ["Qual o prazo?"]
