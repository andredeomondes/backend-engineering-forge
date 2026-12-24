from exercicio import impressao, limpar, planejar


def test_limpa_ruido_de_paginas():
    paginas = [f"Manual  interno\n{corpo}\nPágina {i}" for i, corpo in enumerate(["Como configu-\nrar o   roteador", "Ligue o cabo\n\n\n\nEspere", "Pronto\n3"], 1)]
    texto = limpar(paginas)
    assert "Como configurar o roteador" in texto
    assert "Ligue o cabo\n\nEspere" in texto
    for ruido in ["Manual", "Página", "3", "  "]:
        assert ruido not in texto


def test_duas_paginas_nao_provam_repeticao():
    assert limpar(["Aviso\na", "Aviso\nb"]).count("Aviso") == 2


def test_hash_muda_com_texto_ou_versao():
    assert impressao("a", "v1") == impressao("a", "v1")
    assert len({impressao("a", "v1"), impressao("b", "v1"), impressao("a", "v2")}) == 3
    assert len(impressao("a", "v1")) == 64


def test_plano_e_idempotente_e_protege_da_falha():
    guardados = {"igual": impressao("x", "v1"), "mudou": impressao("velho", "v1"), "sumiu": "h", "ilegivel": "h"}
    plano = planejar({"igual": "x", "mudou": "novo", "chegou": "y", "ilegivel": None}, guardados, "v1")
    assert plano == {"novos": ["chegou"], "alterados": ["mudou"], "iguais": ["igual"], "removidos": ["sumiu"], "falhas": ["ilegivel"]}
    assert planejar({"igual": "x"}, {"igual": guardados["igual"]}, "v2")["alterados"] == ["igual"]
