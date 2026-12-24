# HTTP: métodos, headers, body, status codes, cookies, JSON e CORS

> **Pergunta central:** que mensagem exatamente o cliente envia, e como o servidor diz o que aconteceu?

## Ideia central

**HTTP** é o protocolo de aplicação da web: texto estruturado com **pedido** e **resposta**. Cada pedido é independente (o servidor, por padrão, não lembra do anterior — HTTP é *stateless*). Tudo o que parece "memória" (estar logado, ter um carrinho) é construído por cima, com **cookies** e tokens.

## Anatomia de um pedido e de uma resposta

```http
POST /pedidos HTTP/1.1
Host: api.exemplo.com
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...

{"cliente": "ana", "itens": [{"sku": "A1", "qtd": 2}]}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /pedidos/812

{"id": 812, "status": "aberto"}
```

| Parte | Pedido | Resposta |
|---|---|---|
| Primeira linha | **método** + caminho | **código de status** |
| Cabeçalhos (**headers**) | metadados: quem sou, o que envio, o que aceito | metadados: tipo do conteúdo, cache, cookies |
| Corpo (**body**) | dados enviados (opcional) | dados devolvidos (opcional) |

## Métodos: o verbo do pedido

| Método | Para quê | Seguro | Idempotente |
|---|---|---|---|
| `GET` | ler um recurso | sim | sim |
| `POST` | criar / acionar uma operação | não | **não** |
| `PUT` | substituir um recurso inteiro | não | sim |
| `PATCH` | alterar parte de um recurso | não | depende |
| `DELETE` | remover | não | sim |

- **Seguro:** não muda nada no servidor.
- **Idempotente:** repetir o pedido N vezes deixa o sistema igual a fazê-lo uma vez. É por isso que `POST /pagar` repetido por um clique duplo é perigoso, e `DELETE /pedidos/812` repetido não é.

## Códigos de status

O primeiro dígito diz a família:

- **2xx — deu certo:** `200 OK`, `201 Created`, `204 No Content`.
- **3xx — olhe em outro lugar:** `301` (mudou de vez), `302` (mudou por agora), `304 Not Modified` (use seu cache).
- **4xx — o erro foi do cliente:** `400` pedido malformado, `401` não autenticado, `403` autenticado mas sem permissão, `404` não existe, `409` conflito, `422` dados inválidos, `429` muitas requisições.
- **5xx — o erro foi do servidor:** `500` falha inesperada, `502/503/504` problemas com serviços a montante ou indisponibilidade.

> [!DICA]
> A diferença entre 4xx e 5xx é *quem precisa agir*. Um 4xx devolvido para um erro do servidor engana quem integra com a API.

## Headers que você vai usar toda semana

- `Content-Type`: formato do corpo (`application/json`).
- `Accept`: formato que o cliente quer receber.
- `Authorization`: credenciais (`Bearer <token>`).
- `Cache-Control`, `ETag`: regras de cache.
- `Set-Cookie` / `Cookie`: estado entre pedidos.
- `Location`: para onde ir (em 201 e redirecionamentos).

## JSON

**JSON** é o formato de dados padrão das APIs: objetos `{}`, listas `[]`, textos, números, `true`/`false`, `null`. Não há datas nem `undefined`: datas viajam como texto, de preferência ISO 8601 (`2026-12-07T09:30:00Z`).

```js
const resposta = await fetch("/pedidos", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ cliente: "ana" }),
});
const pedido = await resposta.json();
```

> [!ATENCAO]
> `fetch` **não rejeita** em 404 ou 500, só em falha de rede. Sempre confira `resposta.ok` (ou o status) antes de usar o corpo.

## Cookies

Um cookie é um pequeno valor que o servidor manda (`Set-Cookie`) e o navegador devolve automaticamente em todo pedido ao mesmo site. É a base das sessões. Os atributos importam:

- `HttpOnly`: o JavaScript da página não consegue ler (defende de roubo por XSS).
- `Secure`: só trafega por HTTPS.
- `SameSite`: limita o envio em requisições entre sites (defende de CSRF).
- `Max-Age`/`Expires`: validade.

## CORS

O navegador aplica a **política de mesma origem**: uma página de `app.com` não pode ler respostas de `api.outro.com` a menos que o servidor da API permita. **CORS** é essa permissão, dada por headers de resposta:

```http
Access-Control-Allow-Origin: https://app.com
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type, Authorization
```

Para pedidos "não simples" (métodos como `PUT`, ou `Content-Type: application/json`), o navegador antes manda um `OPTIONS` (**preflight**) perguntando se pode. CORS protege o *usuário no navegador*; **não** protege a sua API de quem chama com `curl`.

> [!NA PRATICA]
> "Erro de CORS" no console quase sempre é a API **sem** o header, ou respondendo ao `OPTIONS` com erro. Abra a aba Rede do navegador e veja o pedido de preflight.

## Em um diagrama

```mermaid
sequenceDiagram
  participant C as Cliente
  participant S as Servidor
  C->>S: POST /tickets + Content-Type + corpo JSON
  alt corpo válido
    S-->>C: 201 Created + Location: /tickets/7
  else corpo inválido
    S-->>C: 400 Bad Request + motivo
  end
```

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-http/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-http
```

## Erros comuns

- Usar `GET` para operações que alteram dados.
- Responder `200` com `{"erro": ...}` no corpo: quebra clientes que confiam no status.
- Achar que CORS é segurança de servidor.
- Colocar segredos na URL: ela aparece em logs e no histórico.
- Esquecer o `Content-Type` e o servidor não interpretar o corpo.

## Teste-se

1. O que significa HTTP ser *stateless*, e como cookies contornam isso?
2. Por que `PUT` é idempotente e `POST` não?
3. Qual a diferença entre `401` e `403`?
4. O que um preflight `OPTIONS` pergunta ao servidor?
5. Por que `fetch` precisa de uma checagem de `ok`?

## Leitura de apoio

Na biblioteca privada (skill `forge-knowledge`):

- *Computer Networking*, cap. 2, seções **2.2 The Web and HTTP** e **2.2.3 HTTP Message Format**.
- *Eloquent JavaScript*, capítulo **HTTP and Forms**, seção "Appreciating HTTP".

## Para registrar no seu resumo

Monte uma "cola" sua com métodos × idempotência e as famílias de status. No mapa mental, parta de *pedido* e *resposta* e ligue cookies, CORS e JSON às partes onde atuam.

## Gabarito

1. Cada requisição é independente: o servidor não lembra da anterior. O cookie faz o navegador reenviar um identificador (sessão) em toda requisição, e o servidor reconhece quem é.
2. `PUT` substitui o recurso por um estado dado: repetir dá o mesmo resultado. `POST` cria ou executa algo: repetir pode criar dois.
3. `401`: não sei quem você é (falta autenticação ou ela é inválida). `403`: sei quem você é, mas você não tem permissão.
4. Pergunta se o servidor aceita, vindo daquela origem, aquele método e aqueles cabeçalhos, antes de o navegador mandar a requisição de verdade.
5. Porque `fetch` só rejeita em falha de rede. Respostas 404 ou 500 chegam como sucesso da promise, com `ok === false`.
