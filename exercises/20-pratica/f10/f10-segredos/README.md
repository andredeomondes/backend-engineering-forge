# Exercício · Gestão de segredos

Escreva três defesas.

- `class Segredo`: `new Segredo(valor)` guarda o texto. `revelar()` devolve; qualquer outra forma de mostrar (`String(s)`, template, `JSON.stringify`, `util.inspect`) dá `[segredo]`. Nenhuma propriedade o expõe.
- `criarAssinador(chaves, atual)`: `chaves` é `{ id: valor }`. `assinar(texto)` devolve `id.assinatura`, com HMAC-SHA256 em base64url da chave `atual`. `conferir(texto, assinatura)` aceita **qualquer** chave da lista, pelo id. Id desconhecido ou formato errado: `false`. `atual` fora da lista lança erro.
- `procurar(arquivos)`: `{ nome: texto }`. Devolve `[{ arquivo, linha, tipo }]` para chave da AWS (`AKIA` + 16 maiúsculas ou números), `chave privada` (`-----BEGIN ... PRIVATE KEY-----`) e `url com senha` (`esquema://usuario:senha@`). Ignore senha que é variável (`${...}`). Tipos: `aws`, `chave privada` e `url com senha`. **Não** devolva o valor.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-segredos
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que a lista de achados não pode trazer o segredo encontrado?
2. Campo privado `#valor`; `toJSON`, `toString` e `[Symbol.for("nodejs.util.inspect.custom")]`.
3. Percorra linha a linha, com uma expressão por tipo.

## Leve para o projeto

O assinador troca o segredo da sessão da Plateia sem desconectar ninguém.
