# Agentes de código: testes antes e hooks

> **Pergunta central:** como garanto que o agente respeita uma regra, mesmo quando ele esquece?

## Ideia central

Um texto no `AGENTS.md` é um **pedido**. O agente costuma obedecer, mas pode esquecer no meio de uma tarefa longa. Um **hook** é uma **trava**: um programa seu que roda antes ou depois de uma ação do agente e pode impedi-la.

Use os dois. O pedido explica o porquê; a trava cobre o que não pode falhar. A outra proteção é a ordem do trabalho: o commit com o teste que falha vem **antes** do commit que o faz passar, e o agente não altera esse teste.

## Modelo mental

```mermaid
sequenceDiagram
  participant V as Você
  participant A as Agente
  participant H as Hook
  V->>V: escreve o teste e vê falhar (commit 1)
  V->>A: faça passar sem mudar o teste
  A->>H: quer editar .env
  H-->>A: bloqueado, com o motivo
  A->>H: quer editar tickets.service.ts
  H-->>A: liberado
  A-->>V: diff pequeno (commit 2)
```

## Na prática

No Claude Code, um hook de `PreToolUse` recebe um JSON pela entrada padrão, com o nome da ferramenta e os argumentos. Código de saída `0` libera. Código `2` bloqueia, e o texto de **stderr** volta para o agente, que corrige o rumo. Outras ferramentas têm mecanismos parecidos, com outros formatos: confira a documentação atual antes de configurar.

```json
{ "tool_name": "Edit", "tool_input": { "file_path": "/repo/.env" } }
```

| Regra | Pedido ou trava? |
|---|---|
| prefira funções pequenas | pedido |
| não editar `.env` | trava |
| rodar o formatador depois de editar | trava, depois da ação |
| não alterar o teste combinado | trava |

1. Um hook precisa ser rápido, porque roda a cada ação.
2. A mensagem diz **o que fazer**, não só o que é proibido.
3. Teste o hook como qualquer programa.

> [!ATENCAO]
> Filtrar comandos de terminal por texto é frágil: há muitos jeitos de ler o mesmo arquivo. Para um segredo de verdade, deixe-o **fora do alcance** do agente.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f47/f47-agentes-hooks/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f47-agentes-hooks
```

## Erros comuns

- Confiar só no texto para algo que não pode acontecer.
- Hook que bloqueia sem explicar, e o agente tenta de novo do mesmo jeito.
- Teste e código no mesmo commit: ninguém sabe se o teste já falhou.

## Teste-se

1. Qual a diferença entre uma regra no AGENTS.md e um hook?
2. Por que o teste que falha vem em um commit separado?
3. Por que a mensagem do hook importa?

## Para registrar no seu resumo

- Pedido explica, trava garante.
- Teste vermelho em um commit, código no seguinte.
- Segredo fica fora do alcance.

## Gabarito

1. A regra é um pedido; o hook é um programa que impede a ação.
2. Para provar que ele detectava o problema antes do código.
3. Porque ela volta para o agente e diz o caminho certo.
