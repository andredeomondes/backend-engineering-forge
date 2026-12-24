import pytest
from exercicio import CacheSemantico, medir

VETORES = {"tem estacionamento?": [1.0, 0.0], "dá para estacionar?": [0.95, 0.31], "que horas abre?": [0.0, 1.0], "vazio": [0.0, 0.0]}


@pytest.fixture
def c():
    hora, chamadas = {"t": 0.0}, []

    def embutir(texto):
        chamadas.append(texto)
        return VETORES.get(texto.lower().strip(), [0.0, 0.0])

    cache = CacheSemantico(embutir, 0.9, 60, lambda: hora["t"])
    assert cache.guardar(1, 1, "Tem estacionamento?", "Sim, na rua ao lado.", True, False) is True
    chamadas.clear()
    cache.hora, cache.chamadas = hora, chamadas
    return cache


def test_exato_nao_gasta_embedding(c):
    assert c.buscar(1, 1, "  tem   ESTACIONAMENTO ") == {"resposta": "Sim, na rua ao lado.", "tipo": "exato"}
    assert c.chamadas == []


def test_parecida_passa_e_diferente_nao(c):
    assert c.buscar(1, 1, "Dá para estacionar?")["tipo"] == "semantico"
    assert c.buscar(1, 1, "Que horas abre?") is None
    assert c.buscar(1, 1, "vazio") is None


def test_evento_e_versao_separam(c):
    assert c.buscar(2, 1, "Tem estacionamento?") is None
    assert c.buscar(1, 2, "Tem estacionamento?") is None


def test_vence(c):
    c.hora["t"] = 59.9
    assert c.buscar(1, 1, "Tem estacionamento?")
    c.hora["t"] = 60
    assert c.buscar(1, 1, "Tem estacionamento?") is None


def test_privada_e_abstencao_ficam_fora(c):
    assert c.guardar(1, 1, "Que horas abre?", "19h", False, False) is False
    assert c.guardar(1, 1, "Que horas abre?", "Não encontrei", True, True) is False
    assert c.buscar(1, 1, "Que horas abre?") is None


def test_medir_mostra_os_dois_lados():
    pares = [{"a": "tem estacionamento?", "b": "dá para estacionar?", "mesma": True}, {"a": "tem estacionamento?", "b": "que horas abre?", "mesma": False}]
    assert medir(pares, VETORES.get, [0.0, 0.9, 0.99]) == [
        {"limite": 0.0, "economia": 1.0, "trocas": 1},
        {"limite": 0.9, "economia": 1.0, "trocas": 0},
        {"limite": 0.99, "economia": 0.0, "trocas": 0},
    ]
    assert medir(pares[1:], VETORES.get, [0.5]) == [{"limite": 0.5, "economia": 0.0, "trocas": 0}]
