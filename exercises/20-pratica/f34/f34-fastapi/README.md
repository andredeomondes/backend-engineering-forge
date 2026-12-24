# Exercício · API com FastAPI

Escreva `criar_app(token)` com uma rota.

- `POST /answers` recebe `{ "question", "role" }`: pergunta de 3 a 500 caracteres; papel `requester` ou `agent`.
- Header `X-Internal-Token` errado ou ausente: 401, **antes** de chamar a busca.
- `obter_busca` é a dependência. Ela devolve uma função `busca(question, role)` com a lista de trechos `{ "id", "text", "score" }`. O teste a substitui.
- Sem trechos: `{ "abstained": true, "text": "", "sources": [] }`.
- Com trechos: `text` é o texto do primeiro, `sources` são os ids e `abstained` é `false`. O `score` não sai.
- Se a busca lançar erro: 503 com `{ "detail": "Busca indisponível" }`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-fastapi
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o token estiver errado, faz sentido gastar com a busca?
2. Uma dependência que confere `Header()` e lança `HTTPException(401)` pode ficar no decorator da rota.
3. Compare o token com `secrets.compare_digest`.

## Leve para o projeto

É o esqueleto do `services/ai` da Plateia.
