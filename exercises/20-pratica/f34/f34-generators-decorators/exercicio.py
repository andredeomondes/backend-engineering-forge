import functools
from contextlib import contextmanager
from itertools import islice


def em_lotes(itens, tamanho: int):
    raise NotImplementedError("Escreva esta parte")


def repetir(vezes: int, erros: tuple[type[Exception], ...]):
    raise NotImplementedError("Escreva esta parte")


def transacao(db):
    raise NotImplementedError("Escreva esta parte")
