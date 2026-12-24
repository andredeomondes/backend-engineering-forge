class MemoriaMem0:
    def __init__(self, cliente, autorizou):
        raise NotImplementedError("Escreva esta parte")

    def lembrar(self, pessoa: str, texto: str) -> bool:
        raise NotImplementedError("Escreva esta parte")

    def buscar(self, pessoa: str, pergunta: str, k: int = 3) -> list[str]:
        raise NotImplementedError("Escreva esta parte")

    def esquecer(self, pessoa: str) -> None:
        raise NotImplementedError("Escreva esta parte")


def comparar(casos: list[dict], memorias: dict) -> dict:
    raise NotImplementedError("Escreva esta parte")
