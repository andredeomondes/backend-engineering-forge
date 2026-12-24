# Exercício · Rotas protegidas e sessão

Escreva o guarda das rotas do front.

- `SessionProvider({ api, children })` chama `api.me()` ao montar: devolve `{ name, role }` ou lança erro se não houver sessão.
- `Protected({ role, children })`: enquanto verifica, mostra `Verificando sessão…`; sem sessão, mostra o link `Entrar`, para `/login?next=` com o caminho atual codificado; com papel errado, `Você não tem acesso a esta página`; senão, os filhos.
- `useSession()` devolve `{ user, logout }`. `logout()` chama `api.logout()` e volta ao estado sem sessão, **mesmo se** a chamada falhar.

Isto é conforto para o usuário. Quem protege os dados é a API: qualquer pessoa pode chamar a rota sem passar pela sua tela.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f06-rotas-autenticacao
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que alguém vê se você mostrar os filhos antes de a verificação terminar?
2. Um contexto com três situações: verificando, sem sessão e com usuário.
3. `encodeURIComponent(location.pathname + location.search)` monta o `next`.

## Leve para o projeto

Usado nas telas de atendente. O teste de 403 continua sendo da API.
