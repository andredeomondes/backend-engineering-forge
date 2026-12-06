# Auditoria da trilha AI Engineer

Data: 2026-12-06 · Fonte auditada: `docs/curriculum/trilha.json` (37 nós,
níveis `lv1`–`lv7`). Estado: **auditado; correções aplicadas ao `trilha.json` em 2026-12-06** (ver coluna Status).

## Veredito

A espinha é coerente: fundamentos → produto em TS (TicketAtlas) → Python →
cérebro de IA (RAG, agentes, evals) → App de treino (MCP, memória, AI Gateway,
multi-tenant). Java, C e MuleSoft em opcionais está certo para o alvo.
Há duas lacunas grandes no caminho principal (Docker e autenticação) e fases
com resíduo da trilha Java/LedgerFlow.

## Lacunas no caminho principal

| # | Lacuna | Evidência | Proposta | Status |
|---|---|---|---|---|
| L1 | Docker só no opcional `f05` | `f10` (ECS/Fargate), `f35` (pgvector, serviço Python) e `f07` exigem container | Item "Dockerfile multi-stage + Compose" no `lv2` (`f26`) | Feito: `f26-docker-compose` |
| L2 | Autenticação de backend só no opcional `f05` | Caminho principal tem só rotas protegidas no React (`f06`) e lab Better Auth (`f27`) | Login, hash de senha, sessão/JWT e autorização por papel no `f26` | Feito: `f26-auth-backend` |
| L3 | Sem tool use / function calling antes do agente | `f08` vai até streaming; `f35` já faz ReAct | Item "tool use em TS" e "prompt caching" no `f08` | Feito por rótulo: tool use em `f08-claude-api`, caching em `f08-llm-custo-latencia` (`f08` está no limite de 10 itens) |
| L4 | Competências de FDE quase ausentes | Integração só em `f27` (MuleSoft, opcional) e `f20` (`lv6`) | Mini-unidade no `lv4`/`lv5`: webhook assinado, API de terceiro, SSO/OAuth, discovery com cliente, demo gravada | Feito: `f35-integracao-externa` e `f36-discovery-demo` |
| L5 | DSA em Python antes do `lv3` | Método manda DSA em Python desde o início | Bloco "Python para DSA" (sintaxe, list/dict/set) no `lv1` | Feito: `f12-python-dsa` |

## Incoerências

| # | Problema | Proposta | Status |
|---|---|---|---|
| I1 | `f09` "Node.js e fundamentos HTTP" só tem NestJS/Fastify e "DI vs Spring" | Reescrever com event loop, módulo `http`, streams, Express base; Nest vai para `f26-nest` | **Achado errado.** `f09` tem 7 unidades de Node (`node-01`–`node-07`: event loop, streams, HTTP nativo). Só o rótulo de DI foi ajustado |
| I2 | `f06` duplica `f26-react-base`/`f26-react`; título cita TS (assunto do `f31`) | Fundir no `f26`, mantendo testes de componente e rotas protegidas | **Parcialmente errado.** `f06` tem 8 unidades de TS (`ts-01`–`ts-08`); a sobreposição de React com `f26` é de aplicação (base vs fluxo) e foi mantida |
| I3 | `f07` pesado para a Estação 1 (Kafka, outbox, inbox, lab Spring/gRPC, "transferência" do LedgerFlow) | Manter Redis (cache, rate limit) + uma fila com retry/DLQ/idempotência; resto para `f18` | Parcial: rótulos de LedgerFlow/Spring trocados; Kafka, outbox e inbox ficaram no `f07` para não mover itens com progresso |
| I4 | `f33` mistura GCP (Cloud Run, Cloud SQL, Artifact Registry) com AWS e repete `f10` | Só AWS + Terraform + rollback/restore, ou fundir em `f10`/`f36-terraform-aws` | Feito: `f33` só AWS |
| I5 | `f01`, `f03`, `f12` com 0 itens; `f29`–`f33` com "becomes" genérico | Preencher `f01`/`f03` (estão no `lv1`, agora); demais quando o bloco se aproximar | **Achado errado.** `f01`, `f03` e `f12` têm `units: true` (js-01–27, sql-01–08, dsa-01); itens vazios são esperados |
| I6 | Entrevistas só no `f11` | Mock leve por estação (pitch de 5 min do projeto + 1 system design de LLM) | Pendente |

## Encaixe nos cargos-alvo (com a trilha corrigida)

| Cargo | Cobertura | Falta |
|---|---|---|
| AI Engineer | Forte: LLM, RAG, agentes, evals, observabilidade de LLM, MCP, gateway | Tool use cedo (L3); custo/latência em produção já previsto |
| Backend (sabe React) | Bom após L1, L2, I1 | Docker e auth no caminho principal |
| Cloud | Básico-intermediário em AWS (`f10`, `f36`) | Profundidade fica no `lv6` (`f21`); certificação opcional (AWS SAA) |
| FDE | Fraco hoje | L4 inteira: integração com sistema do cliente, discovery, demo, escrita |
| Arquiteto de IA | Fundamentos (`f11`, `f36`) | Exige anos de produção; `lv6` (`f22`, `f23`) é o caminho, não um ponto de chegada da trilha |

## Planejamento faltante para mirar pleno

| # | Falta | Evidência | Proposta |
|---|---|---|---|
| P1 | "Definição de Pronto de Pleno" não existe | `SKILLS_MATRIX.md` cita `production-backend.md`, que não a contém | Proposta escrita em [definicao-de-niveis.md](definicao-de-niveis.md) (Júnior → Sênior, era da IA); aceita no ADR 0008 |
| P2 | Documentos de nível desatualizados frente ao ADR 0007 | `competency-levels.md` falava em 65% Java/Spring, GCP, Jenkins, Keycloak, JPA | `competency-levels.md` reescrito (ADR 0008); falta `SKILLS_MATRIX.md` |
| P3 | Avaliações vazias | `assessments/*` só com `.gitkeep` | Banco de cenários por estação: debugging, code review, system design de LLM, mock interview |
| P4 | Operação de produção só no `lv6` | Debugging de produção (`f16`), SLO e postmortem fora das estações | Trazer um recorte mínimo para a Estação 2/3: incidente simulado, runbook, postmortem |
| P5 | Sem plano de entrada no mercado | Pleno exige experiência real; trilha não marca quando buscar vaga | Marco "começar a aplicar" na Estação 2 e trilha seguindo junto do trabalho |

## Ordem sugerida de correção

1. L1 Docker + L2 Auth (baixo esforço, alto impacto).
2. I1 `f09` + I2 fusão `f06`.
3. I3 enxugar `f07`; L3 tool use.
4. L4 mini-unidade FDE; L5 Python para DSA; I4 limpar `f33`.

Regras ao executar: preservar IDs com progresso (mover, não renomear), rodar
`node tools/forge-core/render-formation.js` e `npm run test:system`.
