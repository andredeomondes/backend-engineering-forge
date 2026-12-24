import copy

from exercicio import agrupar, citar, limpar, quando


def seg(inicio, texto, confianca=0.9):
    return {"inicio": inicio, "fim": inicio + 4, "texto": texto, "confianca": confianca}


def test_tira_incerto_vazio_e_repeticao():
    fala = [seg(0, "Boa noite."), seg(4, "ruído", 0.2), seg(8, "Obrigado."), seg(12, "Obrigado."), seg(16, "Obrigado."), seg(20, "  "), seg(24, "A porta abre às 19h."), seg(28, "Obrigado.")]
    antes = copy.deepcopy(fala)
    assert [s["inicio"] for s in limpar(fala, 0.6)] == [0, 8, 24, 28]
    assert fala == antes
    assert len(limpar([seg(0, "a", 0.6)], 0.6)) == 1


def test_junta_sem_cortar_e_guarda_o_tempo():
    fala = [seg(0, "aaaa"), seg(4, "bbbb"), seg(8, "cc")]
    assert agrupar(fala, 9) == [{"inicio": 0, "fim": 8, "texto": "aaaa bbbb"}, {"inicio": 8, "fim": 12, "texto": "cc"}]
    assert [t["texto"] for t in agrupar(fala, 8)] == ["aaaa", "bbbb cc"]
    assert agrupar([], 10) == []


def test_segmento_grande_fica_sozinho():
    assert [t["texto"] for t in agrupar([seg(0, "a"), seg(4, "x" * 20), seg(8, "b")], 5)] == ["a", "x" * 20, "b"]


def test_o_tempo_que_a_pessoa_le():
    assert [quando(s) for s in (0, 125.9, 3599, 3600, 3725)] == ["00:00", "02:05", "59:59", "1:00:00", "1:02:05"]


def test_link_abre_no_segundo_certo():
    trecho = {"inicio": 125.7, "fim": 130, "texto": "A porta abre às 19h."}
    assert citar(trecho, "https://v.dev/watch?v=abc") == {"texto": trecho["texto"], "quando": "02:05", "link": "https://v.dev/watch?v=abc&t=125"}
    assert citar(trecho, "https://v.dev/aula")["link"] == "https://v.dev/aula?t=125"
    assert citar(trecho, "https://v.dev/watch?v=abc&t=9")["link"] == "https://v.dev/watch?v=abc&t=125"
