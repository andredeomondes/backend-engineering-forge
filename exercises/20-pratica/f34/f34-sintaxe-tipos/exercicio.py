from collections import Counter
from dataclasses import dataclass, replace


class Ticket:
    """Transforme numa dataclass imutável."""


def parse_ticket(dados: dict) -> Ticket:
    raise NotImplementedError("Escreva esta parte")


def contar_por_status(tickets: list[Ticket]) -> dict[str, int]:
    raise NotImplementedError("Escreva esta parte")


def com_tag(ticket: Ticket, tag: str) -> Ticket:
    raise NotImplementedError("Escreva esta parte")
