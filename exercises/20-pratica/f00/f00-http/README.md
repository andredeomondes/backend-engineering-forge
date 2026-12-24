# Exercício · HTTP: métodos, headers, body, status codes, cookies, JSON, CORS

Escreva as duas pontas do protocolo, sem biblioteca. O HTTP/1.1 é texto com linhas terminadas em `\r\n`.

- `lerPedido(texto)` devolve `{ method, path, query, headers, body }`. Os nomes dos headers ficam em minúsculas, e `query` é um objeto.
- `montarResposta(status, corpo)` devolve o texto completo com `Content-Type: application/json; charset=utf-8` e `Content-Length` em **bytes**.
- Use as frases `200 OK`, `201 Created`, `400 Bad Request` e `404 Not Found`.

Depois rode `curl -v https://example.com` e identifique cada parte que você montou.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-http
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. "Olá" tem 3 caracteres. Quantos bytes tem em UTF-8?
2. O corpo começa depois da primeira linha vazia: separe em `\r\n\r\n` uma vez só.
3. `new URL(alvo, "http://local")` separa caminho e busca; `Buffer.byteLength` conta bytes.

## Leve para o projeto

No `ts-09` o `node:http` faz essa parte. Agora você sabe o que ele esconde.
