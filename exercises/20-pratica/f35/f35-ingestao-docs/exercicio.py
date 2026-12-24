import hashlib
import re


def limpar(paginas: list[str]) -> str:
    raise NotImplementedError("Escreva esta parte")


def impressao(texto: str, versao: str) -> str:
    raise NotImplementedError("Escreva esta parte")


def planejar(lidos: dict[str, str | None], guardados: dict[str, str], versao: str) -> dict[str, list[str]]:
    raise NotImplementedError("Escreva esta parte")
