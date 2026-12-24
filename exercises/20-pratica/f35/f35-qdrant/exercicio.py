COLECAO = "trechos"


def preparar(cliente, dimensao: int) -> None:
    raise NotImplementedError("Escreva esta parte")


def gravar(cliente, trechos: list[dict], modelo: str) -> None:
    raise NotImplementedError("Escreva esta parte")


def buscar(cliente, vetor: list[float], evento_id: int, modelo: str, k: int) -> list[dict]:
    raise NotImplementedError("Escreva esta parte")


def recall(exata: list[str], aproximada: list[str]) -> float:
    raise NotImplementedError("Escreva esta parte")
