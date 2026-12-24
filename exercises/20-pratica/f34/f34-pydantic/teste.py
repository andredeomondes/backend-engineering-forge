import json

from exercicio import Answer, ler_resposta

BOA = {"text": " Em 15 dias. ", "citations": [{"chunk_id": "g1", "quote": "15 dias"}], "abstained": False}


def ler(**mudancas):
    return ler_resposta(json.dumps({**BOA, **mudancas}))


def test_aceita_resposta_e_abstencao():
    resposta, erros = ler()
    assert erros is None and isinstance(resposta, Answer)
    assert (resposta.text, resposta.citations[0].chunk_id) == ("Em 15 dias.", "g1")
    assert ler(text="", citations=[], abstained=True)[0].abstained is True


def test_recusa_incoerencia():
    for mudancas in [{"abstained": True}, {"citations": []}, {"text": "  "}, {"text": "", "citations": []}]:
        resposta, erros = ler(**mudancas)
        assert resposta is None and erros, mudancas


def test_nao_converte_nem_ignora():
    for mudancas in [{"abstained": "sim"}, {"abstained": 0}, {"fonte": "g1"}, {"citations": [{"chunk_id": "g1", "quote": "a", "x": 1}]}]:
        assert ler(**mudancas)[0] is None, mudancas
    assert ler_resposta("não é json")[0] is None


def test_erro_aponta_o_campo_sem_mostrar_o_valor():
    _, erros = ler(citations=[{"chunk_id": 98765, "quote": "a"}])
    assert any(erro.startswith("citations.0.chunk_id:") for erro in erros)
    assert "98765" not in " ".join(erros)
