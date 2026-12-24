import math
import re
import unicodedata
from collections import Counter


def palavras(texto: str) -> list[str]:
    raise NotImplementedError("Escreva esta parte")


class Motor:
    def __init__(self, textos: dict[str, str]):
        raise NotImplementedError("Escreva esta parte")

    def buscar(self, pergunta: str, k: int = 3) -> list[tuple[str, float]]:
        raise NotImplementedError("Escreva esta parte")

    def explicar(self, pergunta: str, id_: str) -> list[str]:
        raise NotImplementedError("Escreva esta parte")
