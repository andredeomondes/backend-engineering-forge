import json

import pytest
from exercicio import avancar, decidir


def inicio():
    return {"mensagens": [{"papel": "usuario", "texto": "Estorne o pedido 7"}], "situacao": "rodando", "pendente": None, "passos": 0}


def roteiro(*decisoes):
    fila = list(decisoes)
    return lambda mensagens: fila.pop(0) if len(fila) > 1 else fila[0]


def montar():
    log = []

    def buscar(id):
        if id == 99:
            raise KeyError("99")
        return f"pedido {id}"

    def estornar(id):
        log.append(id)
        return "feito"
    return log, {"buscar": {"run": buscar, "sensivel": False}, "estornar": {"run": estornar, "sensivel": True}}


def test_consulta_e_responde_sem_mudar_o_original():
    _, tools = montar()
    estado = inicio()
    fim = avancar(estado, roteiro({"tool": "buscar", "args": {"id": 7}}, {"tool": "buscar", "args": {"id": 99}}, {"resposta": "ok"}), tools, 5)
    assert (fim["situacao"], fim["passos"]) == ("fim", 3)
    resultados = [m["conteudo"] for m in fim["mensagens"] if m["papel"] == "tool"]
    assert resultados[0] == "pedido 7" and resultados[1].startswith("erro:")
    assert estado == inicio()


def test_pausa_sobrevive_a_queda_e_retoma():
    log, tools = montar()
    modelo = roteiro({"tool": "estornar", "args": {"id": 7}}, {"resposta": "Estornado"})
    pausado = json.loads(json.dumps(avancar(inicio(), modelo, tools, 5)))
    assert (pausado["situacao"], pausado["pendente"], log) == ("aguardando", {"tool": "estornar", "args": {"id": 7}}, [])
    assert avancar(pausado, modelo, tools, 5) == pausado
    fim = avancar(decidir(pausado, True, tools), modelo, tools, 5)
    assert (fim["situacao"], fim["pendente"], log) == ("fim", None, [7])


def test_recusa_nao_executa():
    log, tools = montar()
    modelo = roteiro({"tool": "estornar", "args": {"id": 7}}, {"resposta": "Certo"})
    pausado = avancar(inicio(), modelo, tools, 5)
    retomado = decidir(pausado, False, tools)
    assert retomado["mensagens"][-1]["conteudo"] == "recusado pela pessoa" and log == []
    with pytest.raises(ValueError):
        decidir(retomado, True, tools)


def test_limite_e_tool_desconhecida():
    _, tools = montar()
    r = avancar(inicio(), roteiro({"tool": "nada", "args": {}}), tools, 3)
    assert (r["situacao"], r["passos"]) == ("limite", 3)
