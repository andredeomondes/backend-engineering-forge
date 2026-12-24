# Teste de carga da plate.ia

Copie para `docs/carga.md` do seu repositório e troque tudo que está entre colchetes.

**Resposta curta:** com [200] pessoas disputando [50] lugares, saíram [50] ingressos e nenhuma venda dupla. O mapa
aguenta [N] visitas por segundo com p95 de [N] ms. O primeiro limite foi [o quê].

| Onde rodou | Valor |
|---|---|
| API | [2 cópias, CPU, memória] |
| Banco | [tamanho, conexões] |
| Quem gerou a carga | [outra máquina, região] |
| Versão | [commit] |

| Teste | Carga | p50 | p95 | Erros | Passou? |
|---|---|---|---|---|---|
| Disputa | 200 pessoas, 50 lugares | [ms] | [ms] | [%] | [sim ou não] |
| Dia normal | [50/s, 3 min] | [ms] | [ms] | [%] | [sim ou não] |
| Abertura da venda | [200/s, 1 min] | [ms] | [ms] | [%] | [sim ou não] |
| Resistência | [50/s, 1 h] | [ms] | [ms] | [%] | [sim ou não] |
| Limite | [subiu até N/s] | [ms] | [ms] | [%] | [onde quebrou] |
| Com IA lenta | [30/s no mapa, 3/s na conversa] | [ms] | [ms] | [%] | [sim ou não] |

## O que quebrou primeiro, e por quê

[Gráfico de CPU, conexões do banco e fila no mesmo horário. Diga a causa com o número que prova.]

## Uma mudança, medida

| | Antes | Depois |
|---|---|---|
| [mudança: índice, cache, conexões] | [p95] | [p95] |

## O que este teste não prova

[Exemplo: uma região só, dados fictícios, provedor de IA falso.]
