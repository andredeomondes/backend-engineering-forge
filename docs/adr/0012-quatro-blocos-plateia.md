# ADR 0012 — Quatro blocos e a Plateia como projeto final

Status: aceito · Data: 2026-12-24 · Ajusta o [ADR 0011](0011-quatro-etapas-por-projetos.md).

## Contexto

O alvo é engenheiro de IA e full stack, capaz de fazer o produto inteiro, com o jeito de trabalhar do FDE:
ouvir quem usa, fechar escopo e medir resultado. A pesquisa comparou nove grades de curso, seis mapas do
roadmap.sh e nove anúncios de vaga. Oito dos nove pedem LLM, RAG ou agentes; sete, Python; seis, React.

## Decisão

1. **Quatro blocos, cerca de 235 h:** Base (60), Produto (68), IA (67) e Operação (40).
2. **Python entra já no Bloco 1**, depois de TypeScript e SQL.
3. **Projeto final: [Plateia](../../projects/24-plateia/README.md)**, ingressos para eventos pequenos com mapa de
   lugares e assistente de IA, em 4 versões. Cresce junto com os blocos.
4. **IA liberada no projeto final e proibida nos miniprojetos.** Reserva, permissões, pagamento e avaliação
   são escritos à mão.
5. **Cada peça com um motivo:** BullMQ para hora marcada no Node, RabbitMQ para avisar serviços em Node e
   Python, Redis para limite e cache, pgvector como banco vetorial.
6. **Mem0 e cache semântico entram na v4 e só ficam se ganharem** da versão simples nas mesmas avaliações.
7. **Assuntos novos:** descoberta e escopo, Qdrant, RabbitMQ em Python, servidor MCP de RAG, evals em quatro
   camadas, memória, cache de IA, Telegram e página de resultado.
8. **Algoritmos:** um problema por semana, em paralelo.

## Alternativas recusadas

| Alternativa | Por que não |
|---|---|
| Loja em microsserviços | meses ligando serviços antes de existir produto |
| Kafka no projeto | volume pequeno, e ninguém relê o histórico; a aula fica opcional |
| Manter a central de chamados como projeto final | resolve o problema de ninguém que o estudante conheça |
| Cinema inventado | não tem usuário real para medir resultado |

## Consequências

- Nenhum ID mudou ou sumiu. O item `f47-portfolio-vagas` foi para a fase 53, com a aula.
- O TicketAtlas continua como **sistema de treino** das aulas e dos exercícios. As marcações dele ficam.
- NotaCerta, PatchLab, DiárioVivo e RotaViva viram opcionais, para depois.
- O percentual da trilha muda, porque alguns itens passaram a opcionais. As marcações são as mesmas.

## Quando revisar

No fim de cada bloco, com horas reais contra previstas. Se o ritmo for menor que 5 h por semana, corte
primeiro a v4, depois os itens opcionais.
