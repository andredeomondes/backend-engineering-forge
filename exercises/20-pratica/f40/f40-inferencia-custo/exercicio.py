def latencia(entrada: int, saida: int, em_cache: int, prefill_tps: float, decode_tps: float) -> tuple[float, float]:
    raise NotImplementedError("Escreva esta parte")


def memoria_gb(parametros_bi: float, bits: int) -> float:
    raise NotImplementedError("Escreva esta parte")


def prefixo_comum(prompts: list[list[str]]) -> int:
    raise NotImplementedError("Escreva esta parte")


def ponto_de_equilibrio(custo_gpu_hora: float, preco_por_milhao: float) -> float:
    raise NotImplementedError("Escreva esta parte")
