from sqlalchemy import ForeignKey, func, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Guide(Base):
    __tablename__ = "guides"
    id: Mapped[int] = mapped_column(primary_key=True)
    # Título e relação com os trechos.


class Chunk(Base):
    __tablename__ = "chunks"
    id: Mapped[int] = mapped_column(primary_key=True)
    # Guia, posição e texto.


def salvar_guia(session: Session, title: str, textos: list[str]) -> int:
    raise NotImplementedError("Escreva esta parte")


def listar_guias(session: Session) -> list[tuple[str, int]]:
    raise NotImplementedError("Escreva esta parte")
