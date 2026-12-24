import pytest
from exercicio import dividir


def guia(texto):
    return {"id": "g1", "title": "Reembolso", "text": texto, "roles": ["agent"]}


def test_respeita_secoes_e_metadados():
    trechos = dividir(guia("Visão geral.\n\n## Prazo\n\nSão 15 dias.\n\n## Vazia\n\n## Quem aprova\n\nO gestor."), 50, 5)
    assert [(t["position"], t["heading"], t["text"]) for t in trechos] == [
        (0, "Reembolso", "Visão geral."), (1, "Reembolso › Prazo", "São 15 dias."), (2, "Reembolso › Quem aprova", "O gestor.")]
    assert all(t["guide_id"] == "g1" and t["roles"] == ["agent"] for t in trechos)


def test_junta_paragrafos_inteiros_ate_o_limite():
    trechos = dividir(guia("a b c\n\nd e\n\nf g h"), 5, 1)
    assert [t["text"] for t in trechos] == ["a b c\n\nd e", "f g h"]


def test_corta_paragrafo_longo_com_sobreposicao():
    longo = " ".join(map(str, range(10)))
    assert [t["text"] for t in dividir(guia(longo), 4, 1)] == ["0 1 2 3", "3 4 5 6", "6 7 8 9"]
    assert [t["text"] for t in dividir(guia("x y\n\n" + longo + "\n\nz"), 6, 2)] == ["x y", "0 1 2 3 4 5", "4 5 6 7 8 9", "z"]


def test_recusa_sobreposicao_que_nao_anda():
    with pytest.raises(ValueError):
        dividir(guia("a"), 4, 4)
