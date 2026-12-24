from itertools import count

import pytest
from exercicio import em_lotes, repetir, transacao


def test_lotes_leem_so_o_necessario():
    lidos = []

    def fonte():
        for i in count():
            lidos.append(i)
            yield i
    lotes = em_lotes(fonte(), 3)
    assert lidos == []
    assert next(lotes) == [0, 1, 2]
    assert len(lidos) == 3
    assert list(em_lotes("abcde", 2)) == [["a", "b"], ["c", "d"], ["e"]]
    with pytest.raises(ValueError):
        em_lotes([], 0)


def test_repetir_so_nos_erros_pedidos():
    chamadas = []

    @repetir(3, (ConnectionError,))
    def buscar(falhas, erro=ConnectionError):
        """Busca algo."""
        chamadas.append(1)
        if len(chamadas) <= falhas:
            raise erro(f"falha {len(chamadas)}")
        return "ok"
    assert (buscar.__name__, buscar.__doc__) == ("buscar", "Busca algo.")
    assert buscar(2) == "ok"
    chamadas.clear()
    with pytest.raises(ConnectionError, match="falha 3"):
        buscar(9)
    chamadas.clear()
    with pytest.raises(KeyError):
        buscar(1, erro=KeyError)
    assert len(chamadas) == 1


def test_transacao_confirma_ou_desfaz():
    class Banco:
        def __init__(self):
            self.log = []

        def __getattr__(self, nome):
            return lambda: self.log.append(nome)
    db = Banco()
    with transacao(db) as mesmo:
        assert mesmo is db
        db.gravar()
    assert db.log == ["begin", "gravar", "commit"]
    db = Banco()
    with pytest.raises(ZeroDivisionError):
        with transacao(db):
            1 / 0
    assert db.log == ["begin", "rollback"]
