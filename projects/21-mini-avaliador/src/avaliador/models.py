import json
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Case:
    id: str
    question: str
    expected_source: str | None = None
    must_include: tuple[str, ...] = ()
    should_refuse: bool = False


@dataclass(frozen=True)
class Answer:
    case_id: str
    text: str
    sources: tuple[str, ...] = ()


@dataclass
class Report:
    passed: int = 0
    total: int = 0
    failures: list[tuple[str, str]] = field(default_factory=list)  # (id do caso, critério)

    def score(self) -> float:
        raise NotImplementedError("Escreva esta parte")


def read_jsonl(text: str, build) -> tuple[list, list[str]]:
    """Lê um JSON por linha. Devolve (itens, erros); cada erro começa com "linha N:"."""
    raise NotImplementedError("Escreva esta parte")
