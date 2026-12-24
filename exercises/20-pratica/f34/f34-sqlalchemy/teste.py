import pytest
from exercicio import Base, Chunk, Guide, listar_guias, salvar_guia
from sqlalchemy import create_engine, event, func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session


@pytest.fixture
def banco():
    engine = create_engine("sqlite://")
    Base.metadata.create_all(engine)
    consultas = []
    event.listen(engine, "before_cursor_execute", lambda c, cur, sql, *a: consultas.append(sql))
    with Session(engine) as session:
        yield session, consultas


def test_salvar_de_novo_substitui_os_trechos(banco):
    session, _ = banco
    primeiro = salvar_guia(session, "Reembolso", ["a", "b", "c"])
    segundo = salvar_guia(session, "Reembolso", ["novo"])
    session.commit()
    assert primeiro == segundo
    assert session.scalars(select(Chunk.body)).all() == ["novo"]


def test_lista_com_poucas_consultas(banco):
    session, consultas = banco
    for i in range(9, 0, -1):
        salvar_guia(session, f"Guia {i}", ["x"] * (i % 3))
    session.commit()
    session.expire_all()
    consultas.clear()
    assert listar_guias(session) == [(f"Guia {i}", i % 3) for i in range(1, 10)]
    assert len(consultas) <= 2


def test_apagar_leva_os_trechos_e_titulo_e_unico(banco):
    session, _ = banco
    id_ = salvar_guia(session, "A", ["1", "2"])
    session.delete(session.get(Guide, id_))
    session.commit()
    assert session.scalar(select(func.count(Chunk.id))) == 0
    session.add_all([Guide(title="B"), Guide(title="B")])
    with pytest.raises(IntegrityError):
        session.commit()
