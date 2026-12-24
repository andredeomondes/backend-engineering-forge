# Exercício · Validação com Pydantic

Escreva o contrato de resposta do serviço de IA.

- `Citation`: `chunk_id` e `quote`, textos não vazios.
- `Answer`: `text`, `citations` (lista) e `abstained` (verdadeiro ou falso, **sem** conversão de `"sim"` ou `1`).
- Campo desconhecido é recusado nos dois. Espaços nas pontas são removidos.
- Coerência: se `abstained`, `text` e `citations` ficam vazios; senão, há texto e pelo menos uma citação.
- `ler_resposta(texto)` recebe JSON e devolve `(Answer, None)` ou `(None, erros)`. `erros` é uma lista de textos como `citations.0.quote: ...`, **sem** o valor recebido.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-pydantic
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Qual validação precisa olhar dois campos ao mesmo tempo?
2. `StrictBool` não converte. `@model_validator(mode="after")` recebe o objeto pronto e devolve `self`.
3. Em `error.errors()`, junte `loc` com pontos e use `msg`.

## Leve para o projeto

É o contrato da Plateia, dos dois lados.
