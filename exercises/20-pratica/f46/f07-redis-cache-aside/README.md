# Exercício · Cache-aside com Redis e TTL

Escreva `criarCache({ redis, carregar, ttl })` com três garantias. O Redis do teste é falso e guarda o que você manda.

- `obter()` lê a chave `tickets:summary:v1`; se não achar, chama `carregar()`, grava com `redis.set(chave, texto, "EX", ttl)` e devolve.
- **Redis fora do ar é um miss:** nenhum erro dele chega ao usuário, nem na leitura nem na gravação. Conteúdo corrompido também é miss.
- **Sem estouro:** várias chamadas ao mesmo tempo, com a chave vazia, chamam `carregar` **uma** vez.
- `invalidar()` apaga a chave. Se o Redis falhar, segue a vida: o TTL resolve.
- Um erro de `carregar` chega a quem chamou, e a chamada seguinte tenta de novo.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-redis-cache-aside
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quando a chave vence, cem pessoas pedem ao mesmo tempo. Quantas consultas vão ao banco?
2. Guarde a promessa em andamento numa variável e devolva a mesma para todos.
3. Limpe essa variável com `finally`, para um erro não ficar preso.

## Leve para o projeto

Protege a contagem por status da tela Lista. Entre várias instâncias, cada uma ainda carrega uma vez.
