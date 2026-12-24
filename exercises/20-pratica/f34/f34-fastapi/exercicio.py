import secrets
from typing import Callable, Literal

from fastapi import Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

Busca = Callable[[str, str], list[dict]]


def obter_busca() -> Busca:
    raise RuntimeError("Configure a busca real aqui.")


def criar_app(token: str) -> FastAPI:
    app = FastAPI()

    # Modelos, autenticação e rota.
    return app
