from collections import defaultdict, deque

Ligacao = tuple[str, str, str, str]


class Grafo:
    def __init__(self, ligacoes: list[Ligacao]):
        raise NotImplementedError("Escreva esta parte")

    def caminho(self, origem: str, destino: str, maximo: int = 3) -> list[Ligacao] | None:
        raise NotImplementedError("Escreva esta parte")

    def vizinhanca(self, no: str, passos: int) -> set[str]:
        raise NotImplementedError("Escreva esta parte")
