# Exercício · Autenticação no backend: hash de senha, sessão ou JWT e autorização por papel

Escreva a base da autenticação com `node:crypto`. Em produção você usará uma biblioteca; aqui o objetivo é entender o mecanismo.

- `hashSenha(senha)`: `scrypt` com sal aleatório. Devolve texto com o sal e o hash.
- `conferirSenha(senha, guardado)`: compara com `timingSafeEqual`.
- `criarToken({ userId, role }, segredo, agora)`: texto assinado com HMAC que vale **1 hora**.
- `lerToken(token, segredo, agora)`: devolve `{ userId, role }` ou `null` se for adulterado, vencido ou malformado.
- `podeLer(usuario, chamado)`: `401` sem usuário; `404` se o chamado é de outra pessoa e o usuário não é `agent`; senão, `200`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-auth-backend
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que duas pessoas com a mesma senha não podem ter o mesmo hash?
2. Assine o conteúdo **e** a validade. Confira a assinatura antes de fazer `JSON.parse`.
3. `timingSafeEqual` lança erro se os tamanhos forem diferentes: compare o tamanho antes.

## Leve para o projeto

Na Plateia, troque por `argon2` e `jose` e mantenha os mesmos testes.
