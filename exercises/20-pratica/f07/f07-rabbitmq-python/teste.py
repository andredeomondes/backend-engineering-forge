import json
from types import SimpleNamespace

import pytest
from exercicio import FalhaPassageira, criar_tratador

BOM = {"id": "m1", "tipo": "evento.atualizado", "versao": 1, "evento_id": 7, "texto": "Peça às 20h"}


class Canal:
    def __init__(self, passos):
        self.passos = passos

    def basic_ack(self, delivery_tag):
        self.passos.append(("ack", delivery_tag))

    def basic_reject(self, delivery_tag, requeue):
        self.passos.append(("reject", delivery_tag, requeue))

    def basic_publish(self, exchange, routing_key, body, properties):
        self.passos.append(("publish", exchange, routing_key, body, properties.headers))


class Repo:
    def __init__(self, passos):
        self.passos, self.feitos = passos, set()

    def ja_feito(self, id):
        return id in self.feitos

    def marcar(self, id):
        self.passos.append(("marcar", id))
        self.feitos.add(id)


def rodar(corpo, erro=None, headers=None, vezes=1):
    passos = []

    def indexar(evento_id, texto):
        passos.append(("indexar", evento_id, texto))
        if erro:
            raise erro

    tratar = criar_tratador(Repo(passos), indexar, 3)
    bruto = corpo if isinstance(corpo, bytes) else json.dumps(corpo).encode()
    for _ in range(vezes):
        tratar(Canal(passos), SimpleNamespace(delivery_tag=5), SimpleNamespace(headers=headers), bruto)
    return passos


def test_confirma_so_depois_de_gravar():
    assert rodar(BOM) == [("indexar", 7, "Peça às 20h"), ("marcar", "m1"), ("ack", 5)]


def test_repetida_nao_indexa_de_novo():
    passos = rodar(BOM, vezes=2)
    assert [p[0] for p in passos] == ["indexar", "marcar", "ack", "ack"]


@pytest.mark.parametrize("ruim", [b"{quebrado", b"\xff", {}, {**BOM, "tipo": "outro"}, {**BOM, "versao": 2}, {**BOM, "evento_id": "7"}, {**BOM, "texto": ""}, []])
def test_mensagem_invalida_vai_para_as_falhas(ruim):
    assert rodar(ruim) == [("reject", 5, False)]


def test_campo_novo_nao_quebra():
    assert rodar({**BOM, "origem": "api"})[-1] == ("ack", 5)


def test_falha_passageira_espera_e_tenta():
    passos = rodar(BOM, FalhaPassageira())
    assert passos[1:] == [("publish", "", "ia.indexar.espera", json.dumps(BOM).encode(), {"x-tentativas": 1}), ("ack", 5)]
    assert rodar(BOM, FalhaPassageira(), {"x-tentativas": 1})[1][-1] == {"x-tentativas": 2}


def test_desiste_no_limite():
    assert rodar(BOM, FalhaPassageira(), {"x-tentativas": 2})[1:] == [("reject", 5, False)]


def test_erro_desconhecido_nao_derruba_o_consumidor():
    assert rodar(BOM, RuntimeError("bug"))[1:] == [("reject", 5, False)]
