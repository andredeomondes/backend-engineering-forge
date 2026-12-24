# Exercício · Prompt injection e controle de permissões de agentes

Escreva a política que decide se uma ação do agente pode seguir. Ela **não** lê o texto do modelo.

`criarPolitica({ dominios })` devolve `{ leu(origem), decidir(acao, usuario), limparTexto(markdown) }`.

- `leu(origem)`: registra que o agente leu algo. Origens: `sistema`, `guia`, `chamado`, `web`. `chamado` e `web` **contaminam** a conversa, e isso não se desfaz.
- `decidir(acao, usuario)`, com `acao` igual a `{ tipo, efeito, recurso, destino? }`, devolve `"permitir"`, `"confirmar"` ou `"negar"`. Confira nesta ordem:
  1. `recurso.donoId` diferente do usuário, se ele não é `agent`: negar;
  2. `efeito: "envio"` para host fora de `dominios` (host exato, `https`): negar;
  3. `efeito: "escrita"`: confirmar, sempre;
  4. `efeito: "envio"` permitido, com a conversa contaminada: confirmar;
  5. `efeito: "leitura"` ou envio limpo: permitir;
  6. qualquer outro efeito: negar.
- `limparTexto(markdown)`: troca imagens `![alt](url)` para fora de `dominios` por `[imagem removida]`. As outras ficam.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-prompt-injection
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a política lesse a justificativa do modelo, quem poderia escrevê-la?
2. Use `new URL(destino)` dentro de `try`: endereço inválido é negado.
3. `https://app.dev.mal.com` e `https://app.dev@mal.com` não são `app.dev`: compare `url.hostname`.

## Leve para o projeto

Fica entre o agente e as tools na Plateia; cada ataque documentado vira um teste.
