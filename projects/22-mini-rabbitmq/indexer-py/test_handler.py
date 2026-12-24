import json
import sqlite3
from pathlib import Path

import pytest
from handler import SCHEMA, InvalidEvent, handle, parse_event

EXAMPLES = json.loads((Path(__file__).parent.parent / "contracts" / "examples.json").read_text(encoding="utf-8"))


@pytest.fixture
def db():
    conn = sqlite3.connect(":memory:")
    conn.executescript(SCHEMA)
    return conn


def event(id_="e1", version=1, **extra):
    return json.dumps({"eventId": id_, "type": "guide.updated", "guideId": "g", "version": version, "occurredAt": "2026-12-24T10:00:00Z", **extra}).encode()


def chunks(db):
    return [body for (body,) in db.execute("SELECT body FROM chunks ORDER BY position")]


def test_contrato_igual_ao_do_typescript():
    for valid in EXAMPLES["valid"]:
        assert parse_event(json.dumps(valid).encode()) == valid
    for invalid in EXAMPLES["invalid"]:
        with pytest.raises(InvalidEvent):
            parse_event(json.dumps(invalid["event"]).encode())


def test_repetido_nao_duplica(db):
    calls = []

    def load(guide_id):
        calls.append(guide_id)
        return ["a", "b"]
    assert [handle(db, event(), load), handle(db, event(), load)] == ["ack", "ack"]
    assert chunks(db) == ["a", "b"] and calls == ["g"]


def test_queda_no_meio_nao_deixa_nada_pela_metade(db):
    handle(db, event("e1", 1), lambda _: ["velho"])

    def quebra(_):
        raise OSError("disco")
    assert handle(db, event("e2", 2), quebra) == "retry"
    assert handle(db, event("e2", 2), lambda _: ["ok", None]) == "retry"
    assert chunks(db) == ["velho"]
    assert handle(db, event("e2", 2), lambda _: ["novo"]) == "ack"
    assert chunks(db) == ["novo"]


def test_versao_antiga_nao_volta_no_tempo(db):
    handle(db, event("e2", 2), lambda _: ["novo"])
    assert handle(db, event("e1", 1), lambda _: ["velho"]) == "ack"
    assert chunks(db) == ["novo"]
    assert handle(db, event("e3", 3, type="guide.removed"), lambda _: ["x"]) == "ack"
    assert chunks(db) == []


def test_invalido_vai_para_as_falhas_e_o_proximo_segue(db):
    for ruim in (b"{", b"null", event(version=0)):
        assert handle(db, ruim, lambda _: ["x"]) == "failed"
    assert handle(db, event("bom"), lambda _: ["x"]) == "ack"
