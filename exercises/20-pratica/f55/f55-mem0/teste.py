import pytest
from exercicio import MemoriaMem0, comparar


class Mem0Falso:
    def __init__(self, quebrado=False):
        self.dados, self.chamadas, self.quebrado = [], [], quebrado

    def add(self, messages, *, user_id=None):
        self.chamadas.append("add")
        self.dados += [(user_id, m["content"]) for m in messages if m["role"] == "user"]

    def search(self, query, *, top_k=20, filters=None):
        self.chamadas.append("search")
        if self.quebrado:
            raise ConnectionError
        dono = (filters or {}).get("user_id")
        achados = [t for u, t in self.dados if dono is None or u == dono]
        return {"results": [{"id": str(i), "memory": t, "score": 1.0} for i, t in enumerate(achados[:top_k])]}

    def delete_all(self, user_id=None):
        if self.quebrado:
            raise ConnectionError
        self.dados = [(u, t) for u, t in self.dados if u != user_id]


def nova(cliente=None, autorizou=lambda p: True):
    return MemoriaMem0(cliente or Mem0Falso(), autorizou)


def test_cada_pessoa_ve_so_a_sua():
    m = nova()
    assert m.lembrar("ana", "prefiro corredor") is True
    m.lembrar("bia", "vou com minha mãe")
    assert m.buscar("ana", "lugar?") == ["prefiro corredor"]


def test_respeita_o_limite():
    m = nova()
    for i in range(9):
        m.lembrar("ana", str(i))
    assert (len(m.buscar("ana", "x")), len(m.buscar("ana", "x", k=5))) == (3, 5)


def test_sem_autorizacao_nao_grava_nem_busca_mas_apaga():
    c = Mem0Falso()
    c.dados = [("ana", "antigo")]
    m = nova(c, lambda p: False)
    assert (m.lembrar("ana", "x"), m.buscar("ana", "x"), c.chamadas) == (False, [], [])
    m.esquecer("ana")
    assert c.dados == []


def test_busca_quebrada_segue_e_apagar_quebrado_avisa():
    m = nova(Mem0Falso(quebrado=True))
    assert m.buscar("ana", "x") == []
    with pytest.raises(ConnectionError):
        m.esquecer("ana")


def test_pessoa_vazia_e_recusada():
    m = nova()
    for acao in (lambda: m.lembrar(" ", "x"), lambda: m.buscar("", "x"), lambda: m.esquecer("")):
        with pytest.raises(ValueError):
            acao()


def test_comparar():
    class Vazia:
        def lembrar(self, *_):
            return True

        def buscar(self, *_):
            return []

    casos = [
        {"conversa": ["Gosto do CORREDOR", "oi"], "pergunta": "lugar?", "esperado": "corredor"},
        {"conversa": ["oi"], "pergunta": "lugar?", "esperado": "corredor"},
    ]
    assert comparar(casos, {"mem0": nova, "nenhuma": Vazia}) == {"mem0": {"acertos": 1, "total": 2}, "nenhuma": {"acertos": 0, "total": 2}}
