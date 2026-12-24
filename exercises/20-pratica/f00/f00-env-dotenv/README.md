# Exercício · Variáveis de ambiente e `.env`

Escreva `lerConfig(env)`, chamada uma vez quando o app sobe:

- `PORT`: opcional, padrão `3000`. Precisa ser inteiro de 1 a 65535.
- `DATABASE_URL`: obrigatória, começa com `postgres://` ou `postgresql://`.
- `SESSION_SECRET`: obrigatória, com 32 caracteres ou mais.
- Devolva `{ port, databaseUrl, sessionSecret }`, com `port` numérico.
- Se algo estiver errado, lance **um** erro que cite **todas** as variáveis com problema. Nunca mostre o valor delas.

Depois crie um `.env.example` só com os nomes e confira com `git check-ignore .env`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-env-dotenv
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quem lê o log de erro da subida? Ele deveria ver o segredo?
2. Acumule os nomes com problema numa lista e lance no fim.
3. `Number("")` é 0 e `Number("80a")` é NaN: use `Number.isInteger` e teste os limites.

## Leve para o projeto

Vira a configuração da Plateia.
