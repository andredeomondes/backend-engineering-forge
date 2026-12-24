# Exercício · RDS, S3 e ECR

Escreva três peças de apoio.

- `chaveDoArquivo({ dono, nome, id })`: `uploads/<dono>/<id>.<ext>`. A extensão vem do nome, em minúsculas, e só vale `pdf`, `png`, `jpg` ou `md`; outra lança erro. O nome original **não** aparece. `dono` e `id` só podem ter letras, números e hífen.
- `tipoReal(bytes)`: olha o começo do conteúdo e devolve `"pdf"` (`%PDF-`), `"png"` (`89 50 4E 47 0D 0A 1A 0A`), `"jpg"` (`FF D8 FF`) ou `null`.
- `conexoes({ limite, reservadas, tarefas, picoDeDeploy })`: maior pool por tarefa que não estoura o banco. Durante o deploy, existem `tarefas * picoDeDeploy` tarefas ao mesmo tempo (arredonde para cima). O mínimo é 1; se nem isso couber, lance erro.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-aws-rds-s3
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um arquivo chamado `nota.pdf` é um PDF?
2. Pegue o que vem depois do último ponto. `.pdf` sem nome antes também é aceitável.
3. `Math.floor((limite - reservadas) / tarefasNoPico)`.

## Leve para o projeto

Usado no envio de guias em PDF e na configuração do pool da API.
