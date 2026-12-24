# LangChain: agente com middleware, papel e aprovação

> **Pergunta central:** o que muda quando o laço que escrevi à mão vira LangChain, e onde continuam as minhas regras?

## Ideia central

**LangChain** e **LangGraph** aparecem em boa parte das vagas de engenharia de IA. O LangGraph cuida do grafo, do estado e da pausa. O LangChain fica por cima: `create_agent` entrega pronto o laço de modelo e tools.

A parte que é sua entra por **middleware**: código que roda antes, depois ou em volta de cada chamada. É nele que ficam permissão, aprovação humana, limite de passos e troca de modelo. O framework dá o laço, e você continua dono das regras.

## Modelo mental

```mermaid
flowchart LR
  P[pergunta e papel] --> L["create_agent: laço do modelo"]
  L -->|pediu uma tool| H{precisa de aprovação?}
  H -->|sim| E[pausa e guarda o estado] --> D[decisão da pessoa] --> R
  H -->|não| R{o papel permite?}
  R -->|não| N[devolve sem permissão] --> L
  R -->|sim| T[executa a tool] --> L
  L --> F[resposta]
```

## Na prática

| Você escreveu à mão | No LangChain |
|---|---|
| laço com limite de passos | `create_agent` e `ModelCallLimitMiddleware` |
| lista de tools com schema | `@tool` em uma função com tipos |
| estado salvo entre requisições | `checkpointer` e `thread_id` |
| pausa para aprovar | `HumanInTheLoopMiddleware` e `Command(resume=...)` |
| quem está pedindo | `context_schema`, passado em cada chamada |
| conferir a permissão | um middleware com `@wrap_tool_call` |

1. **O papel vem do `context`, nunca da mensagem.** O texto do usuário não prova quem ele é.
2. **`thread_id` identifica a conversa.** Confira no seu código se ela pertence a quem pediu, porque o framework não sabe disso.
3. **Memória só serve para teste.** Com `InMemorySaver`, reiniciar o processo perde as pausas. Em produção, use um checkpointer em banco.
4. **Teste com modelo falso.** Ele devolve as mensagens que você escreveu, e o teste fica rápido e igual todo dia.

**Quando não usar:** uma chamada só, sem tools, fica mais simples com o SDK do provedor. LlamaIndex, CrewAI e os SDKs de agentes dos provedores resolvem problemas parecidos: quem entende o laço aprende outro em poucos dias.

> [!ATENCAO]
> Estas bibliotecas mudam rápido, e muito tutorial usa a versão antiga. Fixe a versão no projeto e confira a data de qualquer exemplo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f41-langchain/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-langchain
```

## Erros comuns

- Copiar um exemplo com `AgentExecutor`, da geração anterior, sem perceber.
- Escrever "só gestores podem" no prompt e achar que isso é controle de acesso.
- Aprovar a tool e não conferir o papel de quem aprovou.

## Teste-se

1. Onde fica a regra de permissão em um agente LangChain?
2. Para que serve o checkpointer?
3. Quando o LangChain não vale a pena?

## Para registrar no seu resumo

- `create_agent` é o laço; middleware são as regras.
- Papel pelo contexto.
- Versão fixada e modelo falso nos testes.

## Gabarito

1. Em middleware, no código, lendo o papel do contexto.
2. Para guardar o estado e poder pausar e continuar a mesma conversa.
3. Em uma chamada simples, sem tools nem estado.
