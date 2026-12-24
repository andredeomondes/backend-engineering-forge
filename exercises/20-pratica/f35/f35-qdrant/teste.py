import pytest
from exercicio import buscar, gravar, preparar, recall
from qdrant_client import QdrantClient

TRECHOS = [
    {"id": "e1-meia", "evento_id": 1, "texto": "Meia-entrada com carteirinha", "vetor": [1.0, 0.1, 0.0]},
    {"id": "e1-porta", "evento_id": 1, "texto": "A porta abre às 19h", "vetor": [0.0, 1.0, 0.0]},
    {"id": "e2-meia", "evento_id": 2, "texto": "Sem meia-entrada", "vetor": [1.0, 0.0, 0.0]},
]


@pytest.fixture
def cliente():
    c = QdrantClient(":memory:")
    preparar(c, 3)
    gravar(c, TRECHOS, "m1")
    return c


def test_ordena_por_nota(cliente):
    achados = buscar(cliente, [1.0, 0.0, 0.0], 1, "m1", 5)
    assert [a["id"] for a in achados] == ["e1-meia", "e1-porta"]
    assert achados[0]["nota"] > 0.99 and achados[0]["texto"] == "Meia-entrada com carteirinha"


def test_filtra_dentro_da_busca(cliente):
    gravar(cliente, [{"id": f"e2-{i}", "evento_id": 2, "texto": "x", "vetor": [1.0, 0.0, 0.0]} for i in range(20)], "m1")
    assert [a["id"] for a in buscar(cliente, [1.0, 0.0, 0.0], 1, "m1", 1)] == ["e1-meia"]


def test_modelos_nao_se_misturam(cliente):
    gravar(cliente, [{"id": "novo", "evento_id": 1, "texto": "n", "vetor": [1.0, 0.0, 0.0]}], "m2")
    assert "novo" not in [a["id"] for a in buscar(cliente, [1.0, 0.0, 0.0], 1, "m1", 9)]
    assert [a["id"] for a in buscar(cliente, [1.0, 0.0, 0.0], 1, "m2", 9)] == ["novo"]


def test_gravar_de_novo_substitui_e_preparar_nao_apaga(cliente):
    gravar(cliente, [{**TRECHOS[1], "texto": "A porta abre às 18h"}], "m1")
    preparar(cliente, 3)
    achados = buscar(cliente, [0.0, 1.0, 0.0], 1, "m1", 9)
    assert len(achados) == 2 and achados[0]["texto"] == "A porta abre às 18h"


def test_recall():
    assert recall(["a", "b", "c", "d"], ["d", "a", "x", "a"]) == 0.5
    with pytest.raises(ValueError):
        recall([], ["a"])
