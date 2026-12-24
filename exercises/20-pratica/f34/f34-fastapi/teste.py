import pytest
from exercicio import criar_app, obter_busca
from fastapi.testclient import TestClient

CORPO = {"question": "Qual é o prazo?", "role": "requester"}


@pytest.fixture
def cenario():
    chamadas = []
    estado = {"trechos": [{"id": "g1", "text": "15 dias", "score": 0.9}, {"id": "g2", "text": "x", "score": 0.1}]}

    def busca(question, role):
        chamadas.append((question, role))
        if isinstance(estado["trechos"], Exception):
            raise estado["trechos"]
        return estado["trechos"]
    app = criar_app("segredo")
    app.dependency_overrides[obter_busca] = lambda: busca
    cliente = TestClient(app)
    return estado, chamadas, lambda corpo=CORPO, token="segredo": cliente.post("/answers", json=corpo, headers={"X-Internal-Token": token} if token else {})


def test_responde_sem_vazar_a_nota(cenario):
    _, chamadas, pedir = cenario
    r = pedir()
    assert (r.status_code, r.json()) == (200, {"text": "15 dias", "sources": ["g1", "g2"], "abstained": False})
    assert chamadas == [("Qual é o prazo?", "requester")]


def test_se_abstem_sem_trechos(cenario):
    estado, _, pedir = cenario
    estado["trechos"] = []
    assert pedir().json() == {"text": "", "sources": [], "abstained": True}


def test_token_e_entrada_invalidos_nao_chegam_na_busca(cenario):
    _, chamadas, pedir = cenario
    assert [pedir(token="errado").status_code, pedir(token=None).status_code] == [401, 401]
    for corpo in [{**CORPO, "question": "a"}, {**CORPO, "role": "admin"}, {}]:
        assert pedir(corpo).status_code == 422
    assert chamadas == []


def test_busca_fora_do_ar(cenario):
    estado, _, pedir = cenario
    estado["trechos"] = RuntimeError("senha=123")
    r = pedir()
    assert (r.status_code, r.json()) == (503, {"detail": "Busca indisponível"})
