import re

EMAIL = r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"
CPF = r"\b\d{3}\.\d{3}\.\d{3}-\d{2}\b"
ETIQUETA = r"\[(?:EMAIL|CPF)_\d+\]"


def mascarar(texto: str) -> tuple[str, dict[str, str]]:
    raise NotImplementedError("Escreva esta parte")


def restaurar(texto: str, mapa: dict[str, str]) -> str:
    raise NotImplementedError("Escreva esta parte")


def responder(texto: str, modelo, log: list[dict]) -> str:
    raise NotImplementedError("Escreva esta parte")


def apagar_pessoa(pessoa: str, armazens: list[dict[str, dict]]) -> int:
    raise NotImplementedError("Escreva esta parte")
