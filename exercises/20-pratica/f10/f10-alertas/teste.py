import pytest
from exercicio import avaliar, dias_restantes, queima, silencio

REGRAS = [{"nivel": "acordar", "longa": "1h", "curta": "5m", "limite": 14, "minimo": 100}, {"nivel": "tarefa", "longa": "6h", "curta": "30m", "limite": 3, "minimo": 100}]


def janelas(h1=(0, 1000), m5=(0, 100), h6=(0, 6000), m30=(0, 500)):
    return {"1h": h1, "5m": m5, "6h": h6, "30m": m30}


def test_velocidade():
    assert queima(7, 100, 0.995) == pytest.approx(14)
    assert queima(0, 0, 0.995) == 0
    for slo in (0, 1, 99.5):
        with pytest.raises(ValueError):
            queima(1, 10, slo)


def test_acorda_so_se_for_serio_e_atual():
    assert avaliar(janelas(h1=(70, 1000), m5=(7, 100)), 0.995, REGRAS) == "acordar"
    assert avaliar(janelas(h1=(70, 1000), m5=(0, 100)), 0.995, REGRAS) is None
    assert avaliar(janelas(h1=(1, 2), m5=(1, 2)), 0.995, REGRAS) is None
    assert avaliar(janelas(h6=(120, 6000), m30=(10, 500)), 0.995, REGRAS) == "tarefa"


def test_quanto_tempo_resta():
    assert dias_restantes(0, 14) == pytest.approx(30 / 14)
    assert dias_restantes(0.5, 3) == pytest.approx(5)
    assert dias_restantes(0.5, 0) == float("inf")
    assert dias_restantes(1.2, 3) == 0


def test_silencio_so_no_horario():
    assert silencio(0, 1801, 1800, True)
    assert not silencio(0, 1800, 1800, True)
    assert not silencio(0, 9999, 1800, False)
