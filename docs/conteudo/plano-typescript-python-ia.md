# Plano de conteúdos: TypeScript, Python e IA

**Isto é só o plano.** Nenhuma peça está escrita. O foco agora é estudar no Forge; o conteúdo sai do que já foi feito.

São **46 assuntos**. Cada um vira um post no [site](https://andredeomondes.dev/posts) e um carrossel no LinkedIn. Só **19** viram Reel.

## A regra

```mermaid
flowchart LR
  E[terminei a unidade no Forge] --> N[anoto em 5 linhas]
  N --> S[post no site]
  S --> L[carrossel no LinkedIn]
  L --> R{dá para mostrar em 40 segundos?}
  R -->|sim| V[Reel]
  R -->|não| F[para aqui]
```

1. **Só publico o que já fiz.** A unidade concluída libera o post, e nunca o contrário.
2. **Um estudo, um exemplo, três formatos.** O exemplo do post é o mesmo do carrossel e do Reel.
3. **No máximo 2 h por semana.** Se passar, corto a peça, e não o estudo.
4. **Nunca publico** gabarito de exercício, trecho de livro da biblioteca, dado de pessoa real nem chave.
5. **Número só com prova**: link para o teste, o relatório ou o commit.

## As quatro séries

| Série | Assuntos | Começa quando |
|---|---|---|
| **TypeScript Core** | 14 | terminar a unidade 01 da `f06` |
| **Python para IA** | 8 | terminar o primeiro item da `f34` |
| **IA na prática** | 18 | entrar na `f08` |
| **Construindo a plate.ia** | 6 | escopo aprovado, junto com as outras |

JavaScript Core já tem 27 posts no site e fica como está. TypeScript Core é a continuação natural: mesmo formato e mesma numeração.

### TypeScript Core

| # | Assunto | Gancho | Sai de | Reel |
|---|---|---|---|---|
| TS01 | Tipos e inferência | Quando o TypeScript já sabe, e quando você precisa dizer | `f06` unidade 01 | não |
| TS02 | Tipar a borda | Por que `JSON.parse` é um buraco no seu código tipado | unidade 01 e 08 | sim |
| TS03 | Interface, type e union | Um status que só aceita três valores | unidade 02 | não |
| TS04 | Tipos literais | O erro de digitação que o editor pega antes de você | unidade 02 | sim |
| TS05 | Narrowing | O `if` que ensina o TypeScript | unidade 03 | não |
| TS06 | União discriminada | Deixe o estado impossível impossível | unidade 03 | sim |
| TS07 | Funções tipadas | O contrato que o autocomplete lê | unidade 04 | não |
| TS08 | Generics | Uma função, vários tipos, nenhum `any` | unidade 04 | sim |
| TS09 | Tipos utilitários | `Pick`, `Omit` e `Partial` sem repetir o tipo inteiro | unidade 05 | não |
| TS10 | Tipos mapeados e condicionais | Quando o tipo calcula outro tipo | unidade 05 | não |
| TS11 | Classes e composição | Herança ou juntar peças? | unidade 06 | não |
| TS12 | unknown, never e any | Os três tipos que mais confundem | unidade 07 | sim |
| TS13 | tsconfig strict | As opções que valem ligar no primeiro dia | unidade 08 | não |
| TS14 | Validação em runtime | O tipo some quando o programa roda | unidade 08 e Zod | sim |

### Python para IA

| # | Assunto | Gancho | Sai de | Reel |
|---|---|---|---|---|
| PY01 | Python para quem vem do JavaScript | O que muda de verdade em uma tarde | `f34-sintaxe-tipos` | sim |
| PY02 | uv e ambientes | Um comando no lugar de quatro | `f34-uv-ambientes` | não |
| PY03 | Pydantic | A mesma ideia do Zod, em Python | `f34-pydantic` | não |
| PY04 | pytest | O teste que parece uma frase | `f34-pytest` | não |
| PY05 | async em Python | Mesma palavra, outro motor | `f34-async` | sim |
| PY06 | FastAPI | Um endpoint tipado e documentado | `f34-fastapi` | não |
| PY07 | Avaliador em Python | Minha primeira nota automática para uma IA | `f34-mini-avaliador` | não |
| PY08 | TypeScript e Python juntos | Dois serviços e um contrato | `f35-contrato-ts-python` | não |

### IA na prática

| # | Assunto | Gancho | Sai de | Reel |
|---|---|---|---|---|
| IA01 | Tokens | Por que a IA cobra por pedaço de palavra | `f08-llm-custo-latencia` | sim |
| IA02 | Prompt com teste | Seu prompt melhorou ou você deu sorte? | `f08-tecnicas-prompt` | não |
| IA03 | Alucinação | A resposta certa às vezes é "não sei" | `f08-alucinacao` | sim |
| IA04 | Saída estruturada | Faça a IA responder em um formato que o código lê | `f08-saida-estruturada` | não |
| IA05 | Embeddings | Como uma busca acha o que você quis dizer | `f35-embeddings-pgvector` | sim |
| IA06 | Chunking | O corte que decide se o RAG funciona | `f35-chunking` | não |
| IA07 | Busca híbrida | Palavra ou significado? Os dois | `f35-rag-hibrido` | não |
| IA08 | Citação | Uma IA que mostra de onde tirou | `f35-citacao-abstencao` | não |
| IA09 | Evals | Como provar que a IA melhorou | `f49-camadas` | sim |
| IA10 | Análise de erros | Li as falhas do meu assistente uma por uma | `f49-analise-erros` | não |
| IA11 | Tool use | A IA não executa nada. Quem executa é você | `f41-tool-use` | sim |
| IA12 | MCP | Uma tomada padrão para ferramentas de IA | `f41-mcp-servidor-cliente` | sim |
| IA13 | Fluxo ou agente | Você talvez não precise de um agente | `f35-react-langgraph` | não |
| IA14 | Prompt injection | A ordem escondida no texto do evento | `f41-prompt-injection` | sim |
| IA15 | Red team | Pedi para uma IA atacar a minha IA | `f49-red-team` | sim |
| IA16 | Cache de prompt | A resposta saiu certa, só mais cara | `f55-cache-prompt` | não |
| IA17 | Lote | O que pode esperar custa menos | `f49-lote` | não |
| IA18 | Memória | Lembrar com permissão e apagar de verdade | `f55-memoria` | não |

### Construindo a plate.ia

| # | Assunto | Gancho | Sai de | Reel |
|---|---|---|---|---|
| PL01 | Escopo | O que quem organiza eventos me contou sobre a planilha | `f54-plateia-escopo` | não |
| PL02 | Disputa da cadeira | 200 pessoas, 50 lugares, zero venda dupla | v1 e `carga/disputa.js` | sim |
| PL03 | Assistente | O Ponto propõe, e você aperta o botão | v2 | sim |
| PL04 | Avaliação | Plantei uma piora, e o CI barrou | v2 | não |
| PL05 | Queda | Desliguei o provedor de IA com o site no ar | v3 | sim |
| PL06 | Resultado | Antes, depois e o que não funcionou | `docs/resultado.md` | não |

## Onde cada formato entra

| Canal | Formato | Ritmo | O que muda |
|---|---|---|---|
| Site | post com código que roda | 1 por semana | é a versão completa, com link para o exercício |
| LinkedIn | carrossel de 7 cards | 1 por semana | o problema, o exemplo e a conclusão |
| Instagram | Reel de 30 a 50 segundos | até 2 por mês | começa no cotidiano e termina no código |

**No Instagram, não crie um quarto post por semana.** O calendário de novembro usava carrossel, meme e dossiê. TypeScript, Python e IA entram na vaga do carrossel técnico.

O jeito de fazer já está no projeto `andredeomondes.dev`: direção editorial em `03-conteudo/instagram/ideias/`, a skill
`andre-linkedin-carousel` para carrossel e a `papel-explica` para Reel didático.

## Ordem para começar

| Lote | Peças | Libera quando |
|---|---|---|
| 1 | TS01 a TS04 | unidades 01 e 02 da `f06` |
| 2 | TS05 a TS08, PL01 | unidades 03 e 04, e o escopo |
| 3 | TS09 a TS14 | resto da `f06` |
| 4 | PY01 a PY08, PL02 | `f34` e a v1 no ar |
| 5 | IA01 a IA18, PL03 a PL06 | Blocos 3 e 4 |

## Quando eu for fazer

- [ ] A unidade está concluída no Forge.
- [ ] O código do exemplo rodou hoje.
- [ ] Conferi versão e nome de função na documentação oficial.
- [ ] O gancho cabe em uma linha e não promete emprego.
- [ ] Para o Reel: a primeira cena mostra a situação, sem apresentação.

## Pauta copiável

```yaml
tipo: pauta-andredeomondes
status: ideia
pilar: ensino
formato: Carrossel
canal: LinkedIn
publico: Devs iniciantes
objetivo: Autoridade
publicacao:
```
