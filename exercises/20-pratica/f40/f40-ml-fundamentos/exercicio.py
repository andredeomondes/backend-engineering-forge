import random


def metricas(reais: list[bool], previstos: list[bool]) -> dict[str, float]:
    raise NotImplementedError("Escreva esta parte")


def escolher_corte(reais: list[bool], notas: list[float], recall_minimo: float) -> float | None:
    raise NotImplementedError("Escreva esta parte")


def dividir(itens: list, grupo, fracao: float, semente: int) -> tuple[list, list]:
    raise NotImplementedError("Escreva esta parte")
