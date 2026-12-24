# Exercício · Tool use: chamada de função, validação de argumentos e limite de passos

Escreva `executarTool(pedido, contexto)`, a peça que fica entre o modelo e o sistema.

- `criarExecutor(tools, limites)` devolve `{ executar(pedido, usuario) }`, com contagem própria. Crie um por conversa.
- Cada tool: `{ schema (Zod), escrita: boolean, run(args, usuario) }`. `limites`: `{ chamadas, caracteres }`.
- `executar({ name, args }, usuario)` devolve:
  - `{ ok: true, content }`, com o resultado em JSON. Acima de `caracteres`, corta e termina com `… [cortado]`;
  - `{ ok: false, content }` com mensagem curta para tool desconhecida (cite as disponíveis), argumento inválido (cite o campo) ou falha no `run` (`A ferramenta falhou`, sem o detalhe);
  - tool de **escrita**: **não** chama `run`. Devolve `{ ok: true, content, proposta: { name, args } }`, com os args já validados.
- Passou de `chamadas`: lança `LimiteDeChamadas`. Toda tentativa conta, até as inválidas.
- Pedido idêntico já feito com sucesso não roda de novo: devolve o mesmo conteúdo.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-tool-use
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que uma tentativa inválida também precisa contar?
2. Guarde os resultados num `Map` com a chave `name + JSON.stringify(args validados)`.
3. Conte primeiro, depois confira existência, schema, repetição e escrita.

## Leve para o projeto

É o centro do agente da Plateia; as propostas viram o cartão de confirmação.
