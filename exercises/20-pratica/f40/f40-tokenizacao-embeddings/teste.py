from exercicio import custo, tokenizar, treinar

TEXTO = "rede rede rede redes parede"


def test_aprende_os_pares_mais_comuns():
    assert treinar(TEXTO, 3) == [("d", "e"), ("e", "de"), ("r", "ede")]
    assert treinar("ab cd", 5) == []


def test_tokeniza_na_ordem_aprendida():
    pares = treinar(TEXTO, 3)
    assert tokenizar("redes", pares) == ["rede", "s"]
    assert tokenizar("zebra", pares) == ["z", "e", "b", "r", "a"]
    assert tokenizar("aaa", [("a", "a")]) == ["aa", "a"]


def test_palavra_comum_custa_menos():
    pares = treinar(TEXTO, 3)
    assert custo("rede rede", pares) == 2
    assert custo("roteador", pares) == 8
