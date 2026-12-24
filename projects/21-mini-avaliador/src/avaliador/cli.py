import argparse
import sys
from pathlib import Path

from .criteria import CRITERIA
from .models import Answer, Case, Report, read_jsonl


def evaluate(cases: list[Case], answers: list[Answer]) -> Report:
    """Um caso passa se cumpre todos os critérios. Sem resposta, reprova com o critério "ausente"."""
    raise NotImplementedError("Escreva esta parte")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="avaliador")
    parser.add_argument("answers", type=Path)
    parser.add_argument("--cases", type=Path, default=Path("data/cases.jsonl"))
    parser.add_argument("--min-score", type=float, default=1.0)
    args = parser.parse_args(argv)
    raise NotImplementedError("Leia, avalie, imprima e devolva 0, 1 ou 2")


if __name__ == "__main__":
    sys.exit(main())
