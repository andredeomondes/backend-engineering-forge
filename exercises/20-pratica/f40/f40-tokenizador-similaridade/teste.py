import pytest
from exercicio import Motor, palavras

TEXTOS = {"g1": "Reiniciar o roteador da sala", "g2": "Trocar o toner da impressora", "g3": "Reiniciar o computador, o erro E-502"}


def test_normaliza():
    assert palavras("Conexão E-502!") == ["conexao", "e", "502"]


def test_busca_pelo_termo_raro():
    motor = Motor(TEXTOS)
    achados = motor.buscar("reiniciar roteador")
    assert [id_ for id_, _ in achados] == ["g1", "g3"]
    assert 0 < achados[1][1] < achados[0][1] <= 1
    assert motor.buscar("ERRO 502")[0][0] == "g3"
    assert motor.buscar("Reiniciar o roteador da sala")[0][1] == pytest.approx(1)


def test_palavra_de_todos_ou_de_ninguem_nao_acha_nada():
    motor = Motor(TEXTOS)
    assert motor.buscar("o") == []
    assert motor.buscar("wifi") == []


def test_explica_o_resultado():
    assert Motor(TEXTOS).explicar("reiniciar o roteador", "g1") == ["roteador", "reiniciar"]
