# Exercício · Testes com pytest

Escreva os testes. Complete duas funções de verificação em `exercicio.py`. Elas recebem uma implementação e lançam erro se ela estiver errada.

- `verificar_desconto(desconto)`: `desconto(total, percentual)` devolve o total com desconto, arredondado para 2 casas. Percentual fora de 0 a 100 lança `ValueError`; 0 e 100 são válidos.
- `verificar_cache(criar)`: `criar(carregar)` devolve uma função `obter(chave)` que chama `carregar(chave)` só na primeira vez de cada chave, **inclusive** quando o valor é `None`.

Cada uma roda sobre a versão certa, que precisa passar, e sobre versões com defeito, que precisam falhar.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-pytest
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que entrada separa `if valor:` de `if chave in guardados:`?
2. Use `pytest.raises` e `pytest.approx` dentro das suas funções: eles funcionam fora de um teste também.
3. Para o cache, conte as chamadas numa lista e peça a mesma chave duas vezes.

## Leve para o projeto

Os testes do serviço de IA seguem esta forma.
