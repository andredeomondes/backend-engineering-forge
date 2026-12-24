import json

import pytest
from avaliador.cli import evaluate, main
from avaliador.models import Answer, Case, Report, read_jsonl


@pytest.fixture
def files(tmp_path):
    cases = tmp_path / "cases.jsonl"
    cases.write_text('{"id": "b", "question": "?", "must_include": ["sim"]}\n{"id": "a", "question": "?", "must_include": ["sim"]}\n', encoding="utf-8")

    def run(*answers, extra="", minimum="0.8"):
        path = tmp_path / "answers.jsonl"
        path.write_text("\n".join(json.dumps(a) for a in answers) + extra, encoding="utf-8")
        return main(["--cases", str(cases), "--min-score", minimum, str(path)])
    return run


def test_nota_e_ausentes():
    report = evaluate([Case("a", "?"), Case("b", "?", "x.md")], [Answer("b", "ok")])
    assert (report.passed, report.total, report.failures, report.score()) == (0, 2, [("a", "ausente"), ("b", "fonte")], 0)
    assert Report().score() == 0


def test_linha_ruim_nao_para_a_leitura():
    items, errors = read_jsonl('{"case_id": "a", "text": "1"}\n{quebrada\n\n{"case_id": "b"}\n{"case_id": "c", "text": "3", "sources": ["x"]}', Answer)
    assert [i.case_id for i in items] == ["a", "c"] and items[1].sources == ("x",)
    assert [e.split(":")[0] for e in errors] == ["linha 2", "linha 4"]


def test_codigo_de_saida(files, capsys):
    bom, ruim = {"case_id": "a", "text": "sim"}, {"case_id": "b", "text": "não"}
    assert files(bom, {**ruim, "text": "sim"}) == 0
    assert files(bom, ruim) == 1
    assert files(bom, ruim, minimum="0.5") == 0
    assert files(bom, ruim, extra="\n{ruim", minimum="0") == 2
    assert "linha 3" in capsys.readouterr().err


def test_relatorio_e_igual_em_qualquer_ordem(files, capsys):
    a, b = {"case_id": "a", "text": "não"}, {"case_id": "b", "text": "não"}
    files(a, b)
    primeiro = capsys.readouterr().out
    files(b, a)
    assert capsys.readouterr().out == primeiro and "0/2" in primeiro
