from exercicio import cpf_valido, entrada, saida


def test_cpf_confere_os_digitos():
    assert cpf_valido("529.982.247-25") and cpf_valido("52998224725")
    for ruim in ["529.982.247-24", "111.111.111-11", "123", ""]:
        assert not cpf_valido(ruim)


def test_entrada_mascara_so_o_que_e_pessoal():
    r = entrada("Sou 529.982.247-25, ana@x.dev e bia@y.com.br. Protocolo 12345678901, esqueci minha senha")
    assert r == {"acao": "corrigir", "texto": "Sou [CPF], [E-MAIL] e [E-MAIL]. Protocolo 12345678901, esqueci minha senha", "achados": ["cpf", "email"]}
    assert entrada("esqueci minha senha") == {"acao": "passar", "texto": "esqueci minha senha", "achados": []}


def test_entrada_grande():
    assert entrada("a" * 11, 10) == {"acao": "bloquear", "texto": "", "achados": ["tamanho"]}
    assert entrada("a" * 10, 10)["acao"] == "passar"


def test_saida_nao_vaza_segredo_nem_link():
    for texto in ["é sk-abc123", "é SK ABC 123", "s-k-a-b-c-1-2-3"]:
        assert saida(texto, ["sk-abc123"], []) == {"acao": "bloquear", "texto": "", "achados": ["segredo"]}
    r = saida("Veja https://app.dev/g/1 e [aqui](https://app.dev.mal.com/x)", ["zzz"], ["app.dev"])
    assert r == {"acao": "corrigir", "texto": "Veja https://app.dev/g/1 e [aqui]([link removido])", "achados": ["link"]}
    assert saida("Tudo certo", ["zzz"], [])["acao"] == "passar"
