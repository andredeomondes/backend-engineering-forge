def queima(erros: int, total: int, slo: float) -> float:
    raise NotImplementedError("Escreva esta parte")


def avaliar(janelas: dict[str, tuple[int, int]], slo: float, regras: list[dict]) -> str | None:
    raise NotImplementedError("Escreva esta parte")


def dias_restantes(orcamento_usado: float, velocidade: float, periodo: float = 30) -> float:
    raise NotImplementedError("Escreva esta parte")


def silencio(ultimo: float, agora: float, esperado: float, dentro_do_horario: bool) -> bool:
    raise NotImplementedError("Escreva esta parte")
