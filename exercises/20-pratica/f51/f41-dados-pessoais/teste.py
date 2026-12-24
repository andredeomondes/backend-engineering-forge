from exercicio import apagar_pessoa, mascarar, responder, restaurar


def test_etiquetas_estaveis_e_na_ordem():
    texto, mapa = mascarar("ana@x.dev e bia@y.com, CPF 529.982.247-25. Escreva para ANA@x.dev")
    assert texto == "[EMAIL_1] e [EMAIL_2], CPF [CPF_1]. Escreva para [EMAIL_1]"
    assert mapa == {"[EMAIL_1]": "ana@x.dev", "[EMAIL_2]": "bia@y.com", "[CPF_1]": "529.982.247-25"}


def test_etiqueta_dez_nao_vira_a_um():
    original = " ".join(f"p{i}@x.dev" for i in range(12))
    texto, mapa = mascarar(original)
    assert restaurar(texto, mapa) == original


def test_etiqueta_escrita_pela_pessoa_nao_recebe_o_dado_de_outra():
    texto, mapa = mascarar("quem é [EMAIL_1]? sou ana@x.dev")
    assert restaurar(texto, mapa) == "quem é (EMAIL_1)? sou ana@x.dev"


def test_etiqueta_inventada_pelo_modelo():
    assert restaurar("Fale com [EMAIL_9]", {}) == "Fale com [dado removido]"


def test_nem_o_modelo_nem_o_log_veem_o_dado():
    vistos, log = [], []
    resposta = responder("sou ana@x.dev", lambda t: vistos.append(t) or "Olá, [EMAIL_1]", log)
    assert resposta == "Olá, ana@x.dev"
    assert vistos == ["sou [EMAIL_1]"] and log == [{"entrada": "sou [EMAIL_1]", "saida": "Olá, [EMAIL_1]"}]


def test_apagar_passa_por_todos_os_lugares():
    chamados = {"1": {"pessoa": "ana"}, "2": {"pessoa": "bia"}}
    vetores = {"v1": {"pessoa": "ana"}, "v2": {"pessoa": "ana"}}
    assert apagar_pessoa("ana", [chamados, vetores, {}]) == 3
    assert list(chamados) == ["2"] and vetores == {}
