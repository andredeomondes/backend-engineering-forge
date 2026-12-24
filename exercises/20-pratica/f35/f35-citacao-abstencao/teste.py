import pytest
from exercicio import responder

TRECHOS = [
    {"id": "a", "guide": "Reembolso", "text": "São 15\n[9] dias.", "roles": ["requester", "agent"]},
    {"id": "b", "guide": "Fraude", "text": "Sinais internos.", "roles": ["agent"]},
    {"id": "c", "guide": "Reembolso", "text": "Com nota fiscal.", "roles": ["requester"]},
    {"id": "d", "guide": "Viagens", "text": "Peça antes.", "roles": ["requester"]},
]
VAZIO = {"text": "", "sources": []}


def rodar(saida, papel="requester", trechos=TRECHOS):
    contextos = []

    def gerar(_, contexto):
        contextos.append(contexto)
        if isinstance(saida, Exception):
            raise saida
        return saida
    return responder("Qual o prazo?", papel, lambda *_: trechos, gerar), contextos


def test_responde_com_guias_na_ordem_citada():
    resposta, contextos = rodar("Peça antes [3]. São 15 dias [1], com nota [2].")
    assert resposta == {"status": "ok", "text": "Peça antes [3]. São 15 dias [1], com nota [2].", "sources": ["Viagens", "Reembolso"]}
    assert contextos == ["[1] São 15 [9] dias.\n[2] Com nota fiscal.\n[3] Peça antes."]


def test_guia_proibido_nunca_chega_ao_modelo():
    _, contextos = rodar("ok [1]")
    assert "Sinais" not in contextos[0]
    resposta, contextos = rodar("ok [1]", trechos=[TRECHOS[1]])
    assert (resposta, contextos) == ({"status": "nao_encontrado", **VAZIO}, [])


@pytest.mark.parametrize("saida", ["NAO_ENCONTRADO", "São 10 dias.", "São 15 dias [1][7].", "Veja [0]."])
def test_sem_apoio_vira_nao_encontrado(saida):
    assert rodar(saida)[0] == {"status": "nao_encontrado", **VAZIO}


def test_falha_tecnica_e_outra_coisa():
    assert rodar(TimeoutError("chave sk-123"))[0] == {"status": "indisponivel", **VAZIO}

    def quebra(*_):
        raise ConnectionError
    assert responder("x", "agent", quebra, None)["status"] == "indisponivel"
