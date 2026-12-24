"""A regra do indexador, sem RabbitMQ: recebe o corpo e diz o que fazer com a mensagem."""
import json
import sqlite3

SCHEMA = """
CREATE TABLE IF NOT EXISTS guides (id TEXT PRIMARY KEY, version INTEGER NOT NULL, removed INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS chunks (guide_id TEXT NOT NULL, position INTEGER NOT NULL, body TEXT NOT NULL, PRIMARY KEY (guide_id, position));
CREATE TABLE IF NOT EXISTS processed_events (event_id TEXT NOT NULL, consumer TEXT NOT NULL, PRIMARY KEY (event_id, consumer));
"""


class InvalidEvent(ValueError):
    pass


def parse_event(body: bytes) -> dict:
    """Confere o mesmo contrato do lado TypeScript. Lança InvalidEvent."""
    raise NotImplementedError("Escreva esta parte")


def handle(db: sqlite3.Connection, body: bytes, load_chunks) -> str:
    """Devolve "ack", "retry" ou "failed".

    - evento inválido: "failed";
    - já processado: "ack", sem refazer;
    - versão menor ou igual à guardada: "ack", sem voltar no tempo;
    - `load_chunks(guide_id)` lançou erro: "retry", sem gravar nada;
    - sucesso: trechos, versão e eventId na mesma transação.
    """
    raise NotImplementedError("Escreva esta parte")
