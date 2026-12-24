import pytest
from exercicio import verificar_cache, verificar_desconto


def desconto(limite_min=lambda p: p < 0, limite_max=lambda p: p > 100, casas=2):
    def calcular(total, percentual):
        if limite_min(percentual) or limite_max(percentual):
            raise ValueError("percentual")
        valor = total * (1 - percentual / 100)
        return valor if casas is None else round(valor, casas)
    return calcular


def cache(confere=lambda chave, guardados: chave in guardados, unica=False):
    def criar(carregar):
        guardados = {}

        def obter(chave):
            chave_real = "x" if unica else chave
            if not confere(chave_real, guardados):
                guardados[chave_real] = carregar(chave)
            return guardados[chave_real]
        return obter
    return criar


@pytest.mark.parametrize("defeito", [desconto(limite_min=lambda p: p <= 0), desconto(limite_max=lambda p: p >= 100), desconto(limite_max=lambda p: False), desconto(casas=None)], ids=["recusa 0", "recusa 100", "aceita 101", "não arredonda"])
def test_percebe_o_defeito_do_desconto(defeito):
    verificar_desconto(desconto())
    with pytest.raises((AssertionError, ValueError, pytest.fail.Exception)):
        verificar_desconto(defeito)


@pytest.mark.parametrize("defeito", [cache(confere=lambda c, g: False), cache(confere=lambda c, g: g.get(c)), cache(unica=True)], ids=["nunca guarda", "não guarda None", "mistura chaves"])
def test_percebe_o_defeito_do_cache(defeito):
    verificar_cache(cache())
    with pytest.raises(AssertionError):
        verificar_cache(defeito)
