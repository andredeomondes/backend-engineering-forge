import ast
import inspect

import exercicio
import numpy as np
from exercicio import mais_parecidos, media_por_grupo, normalizar


def sem_laco():
    arvore = ast.parse(inspect.getsource(exercicio))
    assert not any(isinstance(no, (ast.For, ast.While, ast.comprehension)) for no in ast.walk(arvore)), "use operações do NumPy, sem laço"


def test_normaliza_sem_nan_nem_efeito():
    m = np.array([[3.0, 4.0], [0.0, 0.0]])
    np.testing.assert_allclose(normalizar(m), [[0.6, 0.8], [0, 0]])
    assert m[0, 0] == 3
    sem_laco()


def test_ordena_por_cosseno_e_nao_por_tamanho():
    m = np.array([[100.0, 100.0], [1.0, 0.0], [2.0, 0.0], [0.0, 1.0]])
    assert mais_parecidos(m, np.array([5.0, 0.0]), 3) == [1, 2, 0]
    sem_laco()


def test_media_por_grupo():
    np.testing.assert_allclose(media_por_grupo(np.array([1.0, 3.0, 10.0]), np.array([0, 0, 2]), 4), [2, 0, 10, 0])
    sem_laco()
