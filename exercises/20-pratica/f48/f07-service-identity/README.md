# Exercício · Laboratório NestJS: identidade por serviço e REST/gRPC

Escreva a identidade entre serviços com `node:crypto` e chaves **assimétricas** (Ed25519): quem emite assina com a chave privada, e quem recebe só tem a pública.

- `emitir({ iss, aud, scope }, chavePrivada, agora)`: token `cabeçalho.corpo.assinatura` em base64url. O corpo tem `iss`, `aud`, `scope` (lista), `iat` e `exp`, em segundos, com validade de **60 s**.
- `verificar(token, { aud, scope, chaves, agora })`: `chaves` é `{ emissor: chavePública }`. Devolve o corpo ou lança `AcessoNegado` com `motivo`, nesta ordem:
  - `"token"`: malformado, emissor desconhecido ou assinatura errada;
  - `"expirado"`: `agora >= exp`;
  - `"destino"`: `aud` diferente. Um token feito para o serviço de e-mail não vale no de estornos;
  - `"escopo"`: o escopo pedido não está na lista.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-service-identity
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que ler o emissor antes de conferir a assinatura não é um problema aqui?
2. `sign(null, dados, chave)` e `verify(null, dados, chave, assinatura)` são as funções para Ed25519.
3. Leia o corpo só para escolher a chave; não confie em nada dele até `verify` devolver `true`.

## Leve para o projeto

No projeto, use uma biblioteca pronta (`jose`) ou a identidade da própria nuvem.
