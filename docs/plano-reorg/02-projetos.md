# Projetos

O índice com grupos, horas e situação de cada um está em [projects/README.md](../../projects/README.md).

## Destino de cada projeto

| Projeto | Destino | Motivo |
|---|---|---|
| 11 TicketAtlas | principal, Etapas 1 a 4 | um projeto fundo, com avaliação e produção |
| 17 a 23, miniprojetos | uma novidade cada | aprender a peça isolada antes de integrar |
| 13 NotaCerta | depois da Etapa 4, recomendado | extração multimodal e decisão de quando não confiar no modelo |
| 14 PatchLab | depois da Etapa 4, segundo | execução isolada e avaliação do agente |
| 15 DiárioVivo, 16 RotaViva | alternativas | dependem das vagas que você quiser |
| 01 Order Workbench | concluído | preservado |
| 04 Marketplace | opcional na 1.6 | índices, `EXPLAIN` e concorrência |
| 07 Integrações NestJS | opcional | ideias nos miniprojetos 2 a 4 |
| 08 Pedidos por eventos | opcional | base do miniprojeto 7 |
| 10 Capstone | opcional, em AWS | deploy, SLO e restore ficam no TicketAtlas |
| 06 Agendamentos, 09 Logística, 12 App de treino | pausados | não cabem no tempo até a primeira vaga |
| 02, 03, 05 | arquivo Java | fora do caminho desde o ADR 0007 |

## Uma frase para cada fila

- **BullMQ:** tarefa interna do Node, com Redis já presente.
- **RabbitMQ:** duas linguagens e mais de um destino, sem precisar reler o histórico.
- **Kafka:** vários consumidores releem o mesmo histórico. Neste volume o PostgreSQL bastaria; o uso
  é de aprendizado, e isso deve ser dito na entrevista.

## Regras

- Um miniprojeto aberto por vez. O próximo depende de o anterior entrar no TicketAtlas.
- Um projeto grande por vez, só depois da Etapa 4.
- Para trocar o NotaCerta: a alternativa aparece em vagas que você quer, tem no máximo 2 tecnologias
  novas, reaproveita TypeScript e Python e permite uma demo em cerca de 40 h.
