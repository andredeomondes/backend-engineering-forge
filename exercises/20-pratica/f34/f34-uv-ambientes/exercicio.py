import re

try:
    import tomllib
except ModuleNotFoundError:  # Python 3.10
    import tomli as tomllib


def dependencias(pyproject: str) -> dict[str, list[str]]:
    raise NotImplementedError("Escreva esta parte")


def faltando_no_lock(pyproject: str, lock: str) -> list[str]:
    raise NotImplementedError("Escreva esta parte")
