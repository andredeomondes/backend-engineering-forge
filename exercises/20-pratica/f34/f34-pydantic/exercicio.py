from pydantic import BaseModel, ConfigDict, Field, StrictBool, ValidationError, model_validator


class Citation(BaseModel):
    ...


class Answer(BaseModel):
    ...


def ler_resposta(texto: str) -> tuple[Answer | None, list[str] | None]:
    raise NotImplementedError("Escreva esta parte")
