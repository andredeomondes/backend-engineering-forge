from types import SimpleNamespace


class FalhaPassageira(Exception):
    """O provedor ou o banco não respondeu: vale tentar de novo."""


def criar_propriedades(headers: dict):
    """No projeto, troque por pika.BasicProperties(headers=headers, delivery_mode=2)."""
    return SimpleNamespace(headers=headers, delivery_mode=2)


def criar_tratador(repo, indexar, max_tentativas: int = 3):
    raise NotImplementedError("Escreva esta parte")
