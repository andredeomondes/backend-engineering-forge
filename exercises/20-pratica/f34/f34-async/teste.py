import asyncio

import pytest
from exercicio import processar_todos


def test_mantem_a_ordem_e_separa_as_falhas():
    async def tarefa(x):
        await asyncio.sleep(0.02 / x)
        if x == 2:
            raise ValueError("dois não")
        return x * 10
    assert asyncio.run(processar_todos([1, 2, 3], tarefa, 3, 1)) == [("ok", 10), ("erro", "dois não"), ("ok", 30)]


def test_respeita_o_limite_e_usa_ele_todo():
    agora = maior = 0

    async def tarefa(_):
        nonlocal agora, maior
        agora += 1
        maior = max(maior, agora)
        await asyncio.sleep(0.01)
        agora -= 1
    asyncio.run(processar_todos(range(10), tarefa, 3, 1))
    assert maior == 3


def test_prazo_conta_so_o_trabalho():
    async def tarefa(x):
        await asyncio.sleep(1 if x == "lenta" else 0.05)
        return x
    assert asyncio.run(processar_todos(["a", "b", "c", "lenta"], tarefa, 1, 0.12)) == [("ok", "a"), ("ok", "b"), ("ok", "c"), ("prazo", None)]


def test_cancelar_para_o_que_esta_rodando():
    canceladas = []

    async def tarefa(x):
        try:
            await asyncio.sleep(5)
        except asyncio.CancelledError:
            canceladas.append(x)
            raise

    async def main():
        t = asyncio.create_task(processar_todos([1, 2, 3], tarefa, 2, 10))
        await asyncio.sleep(0.02)
        t.cancel()
        with pytest.raises(asyncio.CancelledError):
            await t
    asyncio.run(main())
    assert sorted(canceladas) == [1, 2]
