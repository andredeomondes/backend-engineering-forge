import dataclasses

import pytest
from exercicio import Ticket, com_tag, contar_por_status, parse_ticket


def test_ticket_e_imutavel_e_tem_padroes():
    ticket = Ticket(id=1, title="Sem rede")
    assert (ticket.status, ticket.tags) == ("open", ())
    with pytest.raises(dataclasses.FrozenInstanceError):
        ticket.title = "outro"


def test_parse_limpa_e_valida():
    assert parse_ticket({"id": 7, "title": "  Sem rede "}).title == "Sem rede"
    for ruim in [{}, {"id": 1}, {"id": 1, "title": "  "}, {"id": 1, "title": "a" * 81}, {"id": 1, "title": 5}, {"id": True, "title": "a"}, {"id": "1", "title": "a"}]:
        with pytest.raises(ValueError):
            parse_ticket(ruim)


def test_conta_por_status():
    tickets = [Ticket(1, "a"), Ticket(2, "b", "closed"), Ticket(3, "c")]
    assert contar_por_status(tickets) == {"open": 2, "closed": 1}
    assert contar_por_status([]) == {}


def test_com_tag_nao_altera_o_original():
    original = Ticket(1, "a")
    novo = com_tag(com_tag(original, "rede"), "rede")
    assert (original.tags, novo.tags) == ((), ("rede",))
