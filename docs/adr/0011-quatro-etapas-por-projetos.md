# ADR 0011 — Quatro etapas guiadas por projetos

Status: aceito · Ajustado pelo [ADR 0012](0012-quatro-blocos-plateia.md) · Data: 2026-12-23 · Ajusta a ordem dos ADRs [0007](0007-ai-engineer-ts-python.md)
e [0009](0009-sete-niveis-c-ts-python.md), a regra de IA do [0008](0008-niveis-por-evidencia-era-ia.md)
e o ritmo do [0010](0010-dsa-programacao-competitiva-cpp.md).

## Contexto

O objetivo é uma vaga de AI Engineer, em Salvador ou remota. O tempo real é de cerca de 5 horas por
semana, e 10 horas são meta. A trilha tinha 36 fases contando para o percentual, com Linux avançado,
confiabilidade e liderança no caminho antes de um projeto de IA publicado. Fila, cache e avaliação
apareciam longe do projeto que as usaria.

## Decisão

1. **Quatro etapas, cerca de 353 h:** API (91), Primeira IA (70), RAG e avaliação (109), Agente e
   produção (83). As horas são estimativa e serão corrigidas com o ritmo real.
2. **Um projeto principal**, o TicketAtlas, com 7 miniprojetos que ensinam uma novidade por vez.
   Depois da Etapa 4, **um** projeto grande em outro campo. O recomendado é o NotaCerta.
3. **HTTP puro → Express → NestJS com Fastify.** O Express entra como miniprojeto curto, para ver
   rota, middleware e erro antes de o Nest organizá-los.
4. **Uma fila para cada motivo:** BullMQ para trabalho interno do Node, RabbitMQ entre TypeScript e
   Python, Kafka só para aprender a reler eventos.
5. **TypeScript no produto e Python na IA.** Java continua arquivado.
6. **C++ só em algoritmos:** 40 problemas no caminho principal. As 644 sessões viram banco opcional
   e servem também à maratona da faculdade.
7. **Agentes de código liberados por habilidade**, de L1 a L4: o agente só escreve o que o estudante
   já fez sozinho e sabe reprovar. Critérios em [03-agentes](../plano-reorg/03-agentes.md).
8. **O que saiu do caminho não some.** Os níveis pausados continuam visíveis, fora do percentual.
9. **Gabaritos fora do Git:** `solutions/locked/` passa a ser ignorada, porque o repositório é público.

## Alternativas recusadas

| Alternativa | Por que não |
|---|---|
| Java, TypeScript e Python juntos | três ecossistemas em 5 h por semana atrasam o projeto de IA |
| Ir direto ao NestJS | esconde o caminho da requisição, que vira mágica |
| Vários projetos grandes | nenhum chega a produção com avaliação |
| Apagar as fases antigas | perderia marcações e histórico |

## Consequências

- Nenhum ID existente mudou ou sumiu. Alguns itens trocaram de fase, e as aulas foram junto.
- O percentual muda porque agora conta menos fases. As marcações são as mesmas.
- Testes que fixavam a ordem antiga foram atualizados; a lista está em
  [ESTADO](../plano-reorg/ESTADO.md).
- Guias completos existem para os 11 projetos novos.
- **Ajuste de 2026-12-24:** todo item das quatro etapas passou a ter teoria e exercício com testes, em vez
  de só a unidade atual e as duas seguintes. Entraram sete assuntos que as vagas pedem, entre eles
  LangChain, RBAC com RLS e avaliação em produção. O projeto final é um aplicativo completo que usa
  todas as fases. A estimativa das etapas sobe cerca de 14 h.

## Quando revisar

No gate de cada etapa, com três números: horas reais contra previstas, vagas vistas que pedem algo
fora da trilha e entregas que ficaram pela metade.
