# Exercício · Repositório criado com estrutura canônica

Escreva em `gitignore.txt` as regras de um projeto Node com TypeScript. O teste copia o arquivo para um repositório temporário e pergunta ao próprio Git.

- Ignore: `node_modules/` em qualquer pasta, `dist/`, `coverage/`, arquivos `.log`, `.env` e variantes como `.env.local`.
- **Não** ignore: `.env.example`, `src/`, `package-lock.json` e a pasta `src/logs/`.

Depois escreva o README do seu próximo projeto com as cinco partes da aula.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-repositorio-estrutura
```

Você edita só `gitignore.txt`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma regra pode desfazer outra? Em que ordem?
2. `!` cria uma exceção e precisa vir depois da regra que ela desfaz.
3. `*.log` pega arquivos; `log*` pegaria também a pasta `logs`.

## Leve para o projeto

É o primeiro arquivo do repositório da Plateia, antes do primeiro commit.
