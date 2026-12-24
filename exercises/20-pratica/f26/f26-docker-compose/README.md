# Exercício · Docker: Dockerfile multi-stage e Compose com Postgres e Redis

Escreva o `Dockerfile` da API e o `compose.yaml`. O teste lê os dois arquivos; rodar de verdade é a segunda parte.

**Dockerfile:** pelo menos dois estágios; versão fixa da imagem (nada de `latest`); copia `package*.json` e roda `npm ci` **antes** de copiar o código; o estágio final não roda como root e inicia com `CMD` em formato de lista.

**compose.yaml:** serviços `api` e `db`; `db` com `healthcheck` e volume nomeado; `api` espera `db` ficar saudável; a senha vem de variável (`${...}`), nunca escrita no arquivo.

Depois, com o Docker aberto: `docker compose config`, `docker compose up --build --wait` e `docker compose exec api whoami`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-docker-compose
```

Você edita só `Dockerfile`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que precisa ser refeito quando você muda uma linha do código? E quando muda uma dependência?
2. Cada instrução é uma camada em cache. O que muda pouco vem primeiro.
3. `depends_on` tem uma forma longa, com `condition: service_healthy`.

## Leve para o projeto

São os arquivos da Plateia.
