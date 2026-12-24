# Claude API em TypeScript: mensagens, papéis e tool use

> **Pergunta central:** como converso com o modelo por código e como deixo ele pedir que meu programa execute funções?

## Ideia central

A API de mensagens é **sem estado**: você envia a lista de mensagens a cada chamada e recebe a próxima. Cada mensagem tem um **papel** (`user` ou `assistant`) e conteúdo; instruções de comportamento vão no campo `system`. **Tool use** (function calling) permite declarar funções que o modelo pode **pedir** para chamar; quem executa é **o seu código**, que devolve o resultado numa nova mensagem.

## Modelo mental

```mermaid
sequenceDiagram
  participant A as Seu código
  participant M as Modelo
  A->>M: mensagens + lista de tools
  M-->>A: stop_reason tool_use (nome e argumentos)
  A->>A: valida e executa a função
  A->>M: tool_result com o mesmo id
  M-->>A: stop_reason end_turn + texto
```

```text
você ──{system, messages, tools}──▶ modelo
modelo ──resposta (texto)──────────▶ fim
modelo ──"quero chamar clima(São Paulo)"──▶ seu código executa ──resultado──▶ modelo ──resposta final
```

- O modelo **nunca executa** nada: ele emite um bloco `tool_use` com nome e argumentos.
- Você responde com um bloco `tool_result` ligado ao id da chamada.
- O laço continua até a resposta não pedir mais ferramentas.
- Segredos: a chave da API fica no servidor, em variável de ambiente, nunca no front-end.

## Na prática

```ts
import Anthropic from "@anthropic-ai/sdk";

const cliente = new Anthropic(); // lê ANTHROPIC_API_KEY do ambiente

const resposta = await cliente.messages.create({
  model: "claude-sonnet-5-5",
  max_tokens: 1024,
  system: "Você responde em português, de forma objetiva.",
  messages: [{ role: "user", content: "Explique idempotência em duas frases." }],
});

for (const bloco of resposta.content) {
  if (bloco.type === "text") console.log(bloco.text);
}
```

Declarando uma ferramenta:

```ts
tools: [{
  name: "buscar_chamado",
  description: "Busca um chamado pelo id",
  input_schema: {
    type: "object",
    properties: { id: { type: "string" } },
    required: ["id"],
  },
}]
```

> [!ATENCAO]
> Os argumentos de uma ferramenta vêm do modelo: trate como **entrada não confiável**. Valide antes de executar, principalmente se a ferramenta altera dados.

> [!DICA]
> Descrições claras de ferramenta pesam mais que nomes bonitos: é por elas que o modelo decide quando e como chamar.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-claude-api/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-claude-api
```

## Erros comuns

- Esperar que a API lembre da conversa.
- Esquecer `max_tokens` (é obrigatório).
- Executar a ferramenta sem validar os argumentos.
- Deixar a chave da API em código ou no navegador.

## Teste-se

1. Quem executa a função num tool use?
2. Como a conversa "continua" se a API não tem estado?
3. Por que validar os argumentos da ferramenta?

## Para registrar no seu resumo

- Sem estado: reenviar `messages`.
- `system` para instruções; `tools` para capacidades.
- Modelo pede, o código executa e valida.

## Gabarito

1. A sua aplicação. O modelo só pede a ferramenta com os argumentos; você executa e devolve o resultado na próxima mensagem.
2. Você reenvia o histórico (as mensagens anteriores) em cada chamada; o estado da conversa mora na sua aplicação.
3. Porque os argumentos vêm do modelo, que pode errar ou ser induzido por prompt injection; sem validar, você executa algo inválido ou perigoso.
