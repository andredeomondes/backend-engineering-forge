# Exercício · Deploy em ECS/Fargate

Escreva a definição de tarefa em `tarefa.json` e a função `simular(eventos, opcoes)`, que decide o que acontece em um deploy.

**`tarefa.json`:** `requiresCompatibilities` com `FARGATE`; `networkMode` `awsvpc`; `cpu` e `memory` em texto; `executionRoleArn` e `taskRoleArn` **diferentes**; um contêiner `api` com imagem etiquetada por um commit de 7 a 40 caracteres hexadecimais, porta 3000, `DATABASE_URL` em `secrets` com um ARN do Secrets Manager, `healthCheck` em `/health` e `stopTimeout` de 30 ou mais.

**`simular`:** `eventos` são os resultados do health check da versão nova, em ordem (`true` ou `false`). Com `{ seguidos, falhas }`: devolve `"trocou"` ao atingir `seguidos` sucessos **consecutivos**; `"voltou"` ao somar `falhas` no total; `"esperando"` se acabou antes.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-aws-compute
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um health check que falha uma vez no começo deveria cancelar o deploy?
2. O segredo tem a forma `{ "name": "DATABASE_URL", "valueFrom": "arn:aws:secretsmanager:..." }`.
3. Zere os sucessos a cada falha, mas não zere as falhas.

## Leve para o projeto

A definição vai para `infra/` da Plateia, criada por Terraform.
