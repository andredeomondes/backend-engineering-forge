# Exercício · IAM e rede básica na AWS

Escreva um simulador reduzido do IAM e um auditor de rede.

- `permitido(politicas, { acao, recurso })`: cada política é uma lista de `{ Effect, Action, Resource }`; `Action` e `Resource` são texto ou lista, com `*` valendo qualquer sequência. Ação ignora maiúsculas; recurso não. `Deny` que casa vence tudo. Sem `Allow` que case: `false`.
- `exageros(politica)`: índices das permissões `Allow` amplas demais: `Action` com `*` sozinho ou `servico:*`, ou `Resource` igual a `*`.
- `expostos(grupos)`: `{ nome: [{ porta, origem }] }`. Nomes, em ordem alfabética, com alguma regra aberta a `0.0.0.0/0` ou `::/0` em porta diferente de 443.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-aws-iam-vpc
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma permissão ampla e uma negação específica casam ao mesmo tempo. Quem ganha?
2. Transforme o padrão em expressão regular: escape os símbolos e troque `*` por `.*`.
3. Procure primeiro qualquer `Deny`; só depois procure um `Allow`.

## Leve para o projeto

Confira as políticas da tarefa do ECS na Plateia.
