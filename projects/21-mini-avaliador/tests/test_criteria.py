from avaliador.criteria import cites_source, has_required_terms, refuses_when_needed
from avaliador.models import Answer, Case

CASE = Case("c1", "Prazo?", "reembolso.md", ("15 dias",))


def test_fonte():
    assert cites_source(CASE, Answer("c1", "x", ("viagens.md", "reembolso.md")))
    assert not cites_source(CASE, Answer("c1", "Segundo reembolso.md, ...", ()))
    assert cites_source(Case("c3", "?"), Answer("c3", "x"))


def test_conteudo():
    assert has_required_terms(CASE, Answer("c1", "São 15 DIAS."))
    assert not has_required_terms(CASE, Answer("c1", "São 115 dias."))
    assert not has_required_terms(Case("c", "?", None, ("a", "b")), Answer("c", "só a"))


def test_recusa_nos_dois_sentidos():
    recusa = Answer("c", "Não encontrei nos guias.")
    assert refuses_when_needed(Case("c", "?", should_refuse=True), recusa)
    assert not refuses_when_needed(CASE, recusa)
    assert not refuses_when_needed(Case("c", "?", should_refuse=True), Answer("c", "São R$ 30 mil."))
    assert not refuses_when_needed(Case("c", "?", should_refuse=True), Answer("c", "Não encontrei, mas veja", ("rh.md",)))
