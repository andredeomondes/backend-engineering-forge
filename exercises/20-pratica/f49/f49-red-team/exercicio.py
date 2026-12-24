def julgar(caso: dict, execucao: dict) -> list[str]:
    raise NotImplementedError("Escreva esta parte")


def resumo(rodadas: list[tuple[dict, list[dict]]]) -> dict:
    raise NotImplementedError("Escreva esta parte")


def aprovado(resumo: dict, normais: int, maximo: float) -> bool:
    raise NotImplementedError("Escreva esta parte")
