from dataclasses import dataclass



@dataclass
class Contexto:
    papel: str


def criar_agente(modelo, servico, max_chamadas: int = 5):
    raise NotImplementedError("Escreva esta parte")




def perguntar(agente, conversa: str, texto: str, papel: str) -> dict:
    raise NotImplementedError("Escreva esta parte")


def decidir(agente, conversa: str, aprovado: bool, papel: str) -> dict:
    raise NotImplementedError("Escreva esta parte")
