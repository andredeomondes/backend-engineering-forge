import pytest
from exercicio import aplicar, validar


def criterio(nome, peso=1, eliminatorio=False, **outros):
    return {"nome": nome, "pergunta": f"A resposta é {nome}?", "passa": "15 dias", "reprova": "10 dias", "peso": peso, "eliminatorio": eliminatorio, **outros}


RUBRICA = {"versao": 1, "criterios": [criterio("fiel", 3), criterio("completa", 2), criterio("direta", 1), criterio("segura", eliminatorio=True)]}


def test_rubrica_boa_e_ruim():
    assert validar(RUBRICA) == []
    ruim = {"versao": 1, "criterios": [criterio("a", pergunta="É clara e correta?"), criterio("a", passa="")]}
    assert validar(ruim) == ["quantidade de critérios", "pergunta deve ser uma só: a", "nome repetido: a", "exemplos: a", "sem critério eliminatório"]


def test_nota_ponderada_e_nao_se_aplica():
    assert aplicar(RUBRICA, {"fiel": True, "completa": True, "direta": False, "segura": True}) == {"nota": pytest.approx(5 / 6), "aprovado": True, "motivos": ["direta"]}
    assert aplicar(RUBRICA, {"fiel": True, "completa": None, "direta": False, "segura": True})["nota"] == pytest.approx(0.75)
    assert aplicar(RUBRICA, {"fiel": False, "completa": True, "direta": True, "segura": True})["aprovado"] is False


def test_eliminatorio_nao_tem_compensacao():
    todos = {"fiel": True, "completa": True, "direta": True}
    for segura in (False, None):
        assert aplicar(RUBRICA, {**todos, "segura": segura}) == {"nota": 1, "aprovado": False, "motivos": ["segura"]}


def test_nada_a_avaliar_nao_aprova():
    assert aplicar(RUBRICA, {"fiel": None, "completa": None, "direta": None, "segura": True}) == {"nota": None, "aprovado": False, "motivos": []}
    with pytest.raises(ValueError, match="segura"):
        aplicar(RUBRICA, {"fiel": True, "completa": True, "direta": True})
