# Exercício · Deploy da API: imagem, variáveis, health check e CI

Escreva o fluxo do GitHub Actions em `ci.yml`. O teste lê o arquivo e confere as regras:

- roda em `pull_request` e em `push` na `main`;
- `permissions` com `contents: read`;
- um job `testes` com o serviço `postgres` (versão fixa e `options` com health check), `npm ci`, lint, typecheck e testes;
- um job `imagem` que só começa se `testes` passar, só roda na `main` e usa `${{ github.sha }}` na etiqueta;
- nenhum segredo escrito no arquivo.

Copie para `.github/workflows/ci.yml` da Plateia e veja rodar num PR com um teste quebrado de propósito.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f53-deploy-ci
```

Você edita só `ci.yml`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o teste falhar, o que impede a imagem de sair?
2. `needs` liga os jobs; `if: github.ref == 'refs/heads/main'` limita onde roda.
3. O serviço fica em `jobs.testes.services.postgres`, com `image`, `env`, `ports` e `options`.

## Leve para o projeto

É a entrega da Plateia.
