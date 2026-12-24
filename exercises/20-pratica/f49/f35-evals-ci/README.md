# Exercício · Evals com pytest e DeepEval no CI

Escreva a barreira do CI. O resultado tem a forma `{"versao": str, "casos": {id: {critério: bool | None}}}`. `None` quer dizer que o provedor falhou naquele caso.

`comparar(base, atual, regras)` devolve `{"codigo", "motivos", "pioraram"}`:

- `regras` é `{critério: {"minimo": fração, "tolerancia": fração}}`.
- Se mais de **10%** dos casos atuais têm algum `None`, o código é `2` (inconclusivo), e os outros motivos não contam.
- Um critério reprova se a taxa ficar abaixo do `minimo` ou cair **mais** que `tolerancia` em relação à base. Casos com `None` ficam fora da taxa.
- Compare só os casos que existem nos **dois** conjuntos para medir a queda. O `minimo` usa todos os atuais.
- Caso que existia na base e **sumiu** reprova, com um motivo que cita o id. Apagar um caso difícil não pode melhorar a nota.
- `codigo` é `1` se algo reprovou e `0` se passou. `pioraram` lista, em ordem, os ids que tinham `True` e agora têm `False` em algum critério.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-evals-ci
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com a taxa se alguém apagar os três casos que falhavam?
2. Calcule a taxa com uma função que recebe o resultado, o critério e os ids.
3. Cuidado com decimais: use uma folga de `1e-9` ao comparar a queda com a tolerância.

## Leve para o projeto

Liga a avaliação ao CI na Plateia. Plante uma piora e veja o PR parar.
