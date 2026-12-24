# Exercício · Rubricas com critérios objetivos e juiz calibrado com notas humanas

Escreva a rubrica como dado e a função que a aplica.

- `validar(rubrica)`: a rubrica é `{"versao", "criterios": [{"nome", "pergunta", "passa", "reprova", "peso", "eliminatorio"}]}`. Devolve a lista de problemas:
  - menos de 3 ou mais de 6 critérios: `quantidade de critérios`;
  - nome repetido: `nome repetido: X`;
  - pergunta sem `?` no fim ou com `" e "`: `pergunta deve ser uma só: X`;
  - `passa` ou `reprova` vazio, ou iguais: `exemplos: X`;
  - nenhum eliminatório: `sem critério eliminatório`.
- `aplicar(rubrica, respostas)`: `respostas` é `{nome: True | False | None}`. Devolve `{"nota", "aprovado", "motivos"}`.
  - Falta resposta para um critério: `ValueError`.
  - `nota` vai de 0 a 1, com os pesos dos não eliminatórios que se aplicam. `None` sai da conta. Se nenhum se aplica, a nota é `None`.
  - Eliminatório `False`: reprovado. Eliminatório `None` também: não dá para garantir segurança que ninguém conferiu.
  - `aprovado` exige nota maior ou igual a 0,7. `motivos` traz os nomes com `False` e os eliminatórios com `None`, na ordem da rubrica.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f49-rubricas
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se ninguém conferiu a segurança, a resposta é segura?
2. Separe os critérios em dois grupos antes de calcular.
3. Percorra a rubrica, e não o dicionário de respostas, para manter a ordem.

## Leve para o projeto

Escreva a sua, com 3 a 5 critérios, para o conjunto da Plateia.
