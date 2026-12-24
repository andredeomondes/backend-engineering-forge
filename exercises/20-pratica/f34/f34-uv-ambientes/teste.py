from exercicio import dependencias, faltando_no_lock

PROJETO = """
[project]
name = "ia"
dependencies = ["Pydantic>=2.9", "psycopg[binary]>=3", "typing_extensions"]
[dependency-groups]
dev = ["pytest>=8", "ruff"]
"""


def test_separa_e_normaliza():
    assert dependencias(PROJETO) == {"producao": ["psycopg", "pydantic", "typing-extensions"], "dev": ["pytest", "ruff"]}


def test_projeto_sem_dependencias():
    assert dependencias('[project]\nname = "x"') == {"producao": [], "dev": []}


def test_acha_o_que_falta_no_lock():
    lock = "\n".join(f'[[package]]\nname = "{nome}"\nversion = "1"' for nome in ["pydantic", "psycopg", "typing-extensions", "pytest"])
    assert faltando_no_lock(PROJETO, lock) == ["ruff"]
