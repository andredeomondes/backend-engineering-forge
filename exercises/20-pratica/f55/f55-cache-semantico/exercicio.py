class CacheSemantico:
    def __init__(self, embutir, limite: float, validade: float, relogio):
        raise NotImplementedError("Escreva esta parte")

    def guardar(self, evento_id: int, versao: int, pergunta: str, resposta: str, publica: bool, absteve: bool) -> bool:
        raise NotImplementedError("Escreva esta parte")

    def buscar(self, evento_id: int, versao: int, pergunta: str) -> dict | None:
        raise NotImplementedError("Escreva esta parte")


def medir(pares: list[dict], embutir, limites: list[float]) -> list[dict]:
    raise NotImplementedError("Escreva esta parte")
