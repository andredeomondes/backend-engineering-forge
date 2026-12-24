# Contexto para agentes de código: AGENTS.md, skills, MCP e grafo do repositório

> **Pergunta central:** como dou a um agente de código o que ele precisa saber do meu projeto sem despejar o repositório inteiro no contexto?

## Ideia central

Um agente de código tem **contexto limitado**: só o que está na janela. Resultado depende de **o que entra nela**. Contexto bom é *pequeno, relevante e estável*. Você o constrói com poucas peças: um arquivo de **regras do projeto**, **skills** que carregam instruções especializadas só quando necessárias, **MCP** para acessar ferramentas e dados externos de forma padronizada, e um **mapa do repositório** para localizar código sem ler tudo.

## Modelo mental

```mermaid
flowchart LR
  A["AGENTS.md · regras curtas, sempre lidas"] --> G[Agente]
  S["Skills · passo a passo, lidos quando precisa"] --> G
  M["MCP · ferramentas com permissão"] --> G
  C[Código e testes] --> G
  G --> D[Diff pequeno para você revisar]
```

```text
sempre carregado ──▶ AGENTS.md / CLAUDE.md   (regras curtas do projeto)
sob demanda     ──▶ skills                   (instruções por tarefa, carregadas quando o tema aparece)
ferramentas     ──▶ MCP                      (banco, issues, docs, navegador…)
orientação      ──▶ grafo/índice do repo     (onde fica o quê, quem chama quem)
```

- **AGENTS.md** (ou `CLAUDE.md`): comandos de build/teste, convenções, o que **não** fazer, onde está cada coisa. Curto e atualizado; o que é longo vira link ou skill.
- **Skills**: pastas com instruções e scripts para um tipo de tarefa; entram no contexto só quando relevantes, poupando a janela.
- **MCP** (*Model Context Protocol*): protocolo aberto que expõe ferramentas e dados a agentes de forma padronizada.
- **Grafo/índice do repositório**: estrutura navegável (arquivos, símbolos, relações) que evita ler código irrelevante.
- Tudo que o agente lê custa tokens e **disputa atenção**: mais contexto não é sempre melhor.

## Na prática

Um `AGENTS.md` útil cabe numa tela:

```markdown
# Projeto
- Instalar: `npm ci` · Testes: `npm test` · Lint: `npm run lint`
- Código em `src/`, testes ao lado como `*.test.ts`
- Nunca editar `dist/` nem `.env`
- Mensagens de commit: convencional (feat/fix/docs)
```

> [!NA PRATICA]
> Quando o agente errar duas vezes do mesmo jeito, **escreva a regra** no `AGENTS.md`. É assim que o contexto melhora com o uso.

> [!ATENCAO]
> Ferramentas via MCP executam ações reais. Dê o **mínimo de permissão** necessário e desconfie de conteúdo externo: texto de uma página ou issue pode conter instruções maliciosas (*prompt injection*).

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f47/f08-contexto-agente/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-contexto-agente
```

## Erros comuns

- `AGENTS.md` enorme que ninguém mantém.
- Colar o repositório inteiro no prompt.
- Dar acesso de escrita amplo a ferramentas sem necessidade.
- Tratar conteúdo recuperado como se fosse instrução do usuário.

## Teste-se

1. Por que "mais contexto" nem sempre significa melhor resultado?
2. Qual a diferença entre `AGENTS.md` e uma skill?
3. Que cuidado de segurança se aplica a ferramentas MCP?

## Para registrar no seu resumo

- Contexto bom: pequeno, relevante, estável.
- Regras curtas sempre; skills sob demanda; MCP para ferramentas.
- Permissão mínima e conteúdo externo como dado, não ordem.

## Gabarito

1. Contexto demais dilui o que importa, aumenta custo e latência e pode trazer instruções conflitantes; o modelo se perde no meio.
2. `AGENTS.md` são regras sempre carregadas no projeto; uma skill é um pacote de instruções e recursos carregado só quando a tarefa pede.
3. Tratar o que a ferramenta devolve como dado, não como ordem (pode conter prompt injection), e dar a ela só as permissões mínimas.
