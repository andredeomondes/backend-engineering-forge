import pytest
from exercicio import causa, priorizar


def caso(id_="1", ate=0, **outros):
    etapas = ["na_base", "candidatos", "enviados", "citados"]
    return {"id": id_, "certos": {"c", "d"}, "correta": False, "sem_resposta": False, **{e: {"x", "c"} if i < ate else {"x"} for i, e in enumerate(etapas)}, **outros}


@pytest.mark.parametrize("ate, esperado", enumerate(["falta_conteudo", "busca", "ordenacao", "geracao", "conferir_nota"]))
def test_primeira_etapa_que_falhou(ate, esperado):
    assert causa(caso(ate=ate)) == esperado


def test_correta_e_sem_resposta():
    assert causa(caso(correta=True)) is None
    assert causa(caso(sem_resposta=True, certos=set())) == "deveria_se_abster"


def test_prioriza_por_quantidade_e_gravidade():
    casos = [caso(str(i), ate=1) for i in range(4)] + [caso("v1", sem_resposta=True, certos=set()), caso("v2", sem_resposta=True, certos=set())] + [caso("g", ate=3), caso("ok", correta=True)]
    assert priorizar(casos, {"deveria_se_abster": 3}) == [
        {"causa": "deveria_se_abster", "quantas": 2, "prioridade": 6, "exemplos": ["v1", "v2"]},
        {"causa": "busca", "quantas": 4, "prioridade": 4, "exemplos": ["0", "1", "2"]},
        {"causa": "geracao", "quantas": 1, "prioridade": 1, "exemplos": ["g"]}]
    assert priorizar([caso(correta=True)], {}) == []
