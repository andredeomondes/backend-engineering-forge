# Estado da reorganização

**Data:** 2026-12-23 · **Situação:** passos 0 a 6 aplicados, sem commit, à espera da sua revisão.

Ponto de partida do estudo: `js-13`. Próximos: diagnóstico de JavaScript, depois as unidades que ele
indicar e `ts-01`. A origem é o banco do painel.

## Quatro blocos (2026-12-24)

As etapas viraram blocos, e a plate.ia virou o projeto final ([ADR 0012](../adr/0012-quatro-blocos-plateia.md)).

| Teste | Antes | Depois | Motivo |
|---|---|---|---|
| `trail-content.test.js`, fases | 0 a 53 | 0 a 55 | descoberta (54) e memória (55) |
| `trail-content.test.js`, ordem | ordem das etapas | Python no Bloco 1; Nest, Redis e React no 2; busca, evals e agente no 3 | ordem do ADR 0012 |
| `practice.test.js`, projeto final | NotaCerta cita todas as fases | plate.ia cita todas as fases | mudou o projeto final |
| `practice.test.js`, diagrama da aula | mermaid ou imagem | mermaid, imagem ou animação | três aulas usam animação |
| `curriculum.test.js`, projetos | 20 | 21 | plate.ia |
| `trail.test.js`, percentual e próximo nível | 24 fases; Bloco 2 começa na fase 8 | 26 fases; começa na 44 | ordem do ADR 0012 |

## Asserções alteradas

Só testes que fixavam a ordem antiga mudaram.

| Teste | Antes | Depois | Motivo |
|---|---|---|---|
| `curriculum.test.js`, projetos da trilha | 9 projetos | 20 projetos | 11 projetos novos |
| `trail-content.test.js`, fases | 0 a 44 | 0 a 53 | 9 fases novas |
| `trail-content.test.js`, ordem | Node antes da API; Nest depois da API em Express; HTML e React antes de IA; RAG antes de Linux | TypeScript, Express, Nest, API; IA antes da tela; Redis e BullMQ antes da IA no projeto; Python, RAG, avaliação, agente | ordem do ADR 0011 |
| `trail-content.test.js`, Nest na `f09` | nenhum item da `f09` cita Nest | a `f45` contém o miniprojeto Express | a `f09` foi para o nível pausado, e a sequência agora é garantida pela `f45` |
| `trail-content.test.js`, paralelos | só `lv7` | `lv5`, `lv6` e `lv7` | conteúdo pausado fica fora do percentual |
| `trail-content.test.js`, limite de itens | usa a `f27` | usa a `f42` | a `f27` virou compacta e aceita menos itens; o limite não mudou |
| `trail.test.js`, percentual | 36 fases | 24 fases | menos fases contam |
| `trail.test.js`, próximo nível | começa na fase 9 | começa na fase 8 | a Etapa 2 abre com fundamentos de IA |

Testes novos: `tools/forge-core/study-flow.test.js`, com 11 casos. A lista de IDs anterior está em
`tools/forge-core/fixtures/trail-ids-antes-adr-0011.json`.

## Correções nas aulas

| Aula | O que mudou | Como foi verificado |
|---|---|---|
| `f48/f07-outbox` | leitura, envio e marcação na mesma transação; evento com `eventId` | PostgreSQL real, dois relays: o código antigo fez 199 envios de 100 eventos; o novo, 100 |
| `f07/f07-inbox-failures` | só pula o que está `processed` | PostgreSQL real: falhou, tentou de novo e gerou um efeito |
| `f45/f26-express-http` | respeita o status do erro | Express real: 400, 413 e 500 sem detalhe interno |
| `f07/f07-retry-dlq` | fila de espera com prazo no lugar de `setTimeout` | por leitura; sem RabbitMQ neste ambiente |
| `f07/f07-rabbitmq-filas` | fila de falhas desde o início e confirmação de envio | por leitura |
| `f48/f07-kafka-topicos` | conexão do consumidor e leitura desde o início | por leitura |
| `f46/f07-redis-cache-aside` | queda do Redis vira miss; sem curinga no `DEL` | por leitura |
| `f46/f09-consumidor-fila` | 201 ou 202, com o motivo | por leitura |

## Sessões que parecem erradas

O cronômetro antigo contava com o app fechado. Nada foi alterado no banco; decida no painel o que
corrigir.

| Data | Unidade | Tempo gravado |
|---|---|---|
| 2026-12-16 | js-10 | 47,1 h |
| 2026-12-17 | js-11 | 32,8 h |

## Em aberto

- Rodar o app desktop no Windows e conferir as telas.
- Testar os exemplos de RabbitMQ, Kafka e Redis com contêiner ao chegar na unidade.
- Ajustar as horas das etapas com o ritmo real, no gate da Etapa 1.
