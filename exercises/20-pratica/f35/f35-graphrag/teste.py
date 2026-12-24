from exercicio import Grafo

L = [("Ana", "trabalha em", "Vendas", "rh.md"), ("Bruno", "gerencia", "Vendas", "org.md"), ("Bruno", "aprova", "Reembolso", "fin.md"), ("Reembolso", "exige", "Nota", "fin.md"), ("Caio", "trabalha em", "TI", "rh.md")]


def test_caminho_mais_curto_com_fontes():
    assert Grafo(L).caminho("Ana", "Reembolso") == [L[0], L[1], L[2]]
    assert Grafo(L).caminho("Ana", "Ana") == []


def test_limite_e_sem_ligacao():
    grafo = Grafo(L)
    assert grafo.caminho("Ana", "Reembolso", 2) is None
    assert grafo.caminho("Ana", "TI") is None
    assert grafo.caminho("Ana", "Zé") is None


def test_circulo_nao_trava_e_atalho_ganha():
    circulo = [("a", "x", "b", "1"), ("b", "x", "c", "2"), ("c", "x", "a", "3"), ("b", "y", "c", "4")]
    assert Grafo(circulo).caminho("a", "c") == [circulo[2]]
    assert Grafo(circulo).caminho("b", "c") == [circulo[1]]
    assert Grafo(circulo).vizinhanca("a", 9) == {"b", "c"}


def test_vizinhanca_por_passos():
    assert Grafo(L).vizinhanca("Ana", 1) == {"Vendas"}
    assert Grafo(L).vizinhanca("Ana", 2) == {"Vendas", "Bruno"}
