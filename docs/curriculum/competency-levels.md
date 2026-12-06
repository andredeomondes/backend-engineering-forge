# Currículo por competências

Níveis de carreira por evidência, conforme o
[ADR 0008](../adr/0008-niveis-por-evidencia-era-ia.md). As evidências de cada
eixo estão em [definicao-de-niveis.md](definicao-de-niveis.md); a ordem dos
assuntos está em `trilha.json` (`lv1`–`lv7`). Fases e IDs do painel continuam
como endereços para exercícios e histórico. Cada eixo pode avançar em ritmo
próprio.

## Níveis

| Nível | Trilha | Entrega e evidência | Lacuna a trabalhar em seguida | Horas |
|---|---|---|---|---:|
| Júnior | `lv1` Fundamentos + `lv2` Estação 1 (TicketAtlas, TS) | TicketAtlas no ar: API Express/Nest com auth, PostgreSQL, Docker Compose, testes, React consumindo a API e chat com IA em streaming. Explicar o trajeto de uma requisição, depurar por stack trace e logs, entender cada linha aceita do agente de código. | Python, RAG, evals e operação | 300–380 |
| Pleno | `lv3` Python + `lv4` Estação 2 (cérebro de IA) + `lv5` Estação 3 (App de treino) | Serviço Python com RAG citado, agente com tools e guardrails, evals no CI, Langfuse/OTel, deploy AWS com IaC. App de treino com MCP, memória, AI Gateway e multi-tenant. Mudança medida antes/depois (precisão, custo, p95), runbook e postmortem de incidente simulado, integração com sistema externo. | Escala, confiabilidade e decisões com impacto em time | 450–560 |
| Sênior | `lv6` Horizonte 2 + trabalho real | SLOs, incidente conduzido, DR com restore provado, FinOps, threat model, RFC aceita por outros, revisão de design alheio, mentoria. | Experiência continuada com usuários, times e operação | sem prazo |

`lv7` (Java, Spring, LedgerFlow, C, MuleSoft, .NET, Go) é opcional e não
entra no cálculo de nível.

## Uso de IA por momento

| Momento | Regra |
|---|---|
| Aprendendo um conceito | Primeira tentativa sem IA; IA só como tutor (dica, não solução) |
| Construindo projeto | IA gera; você escreve a spec antes e o teste independente depois |
| Gate e defesa | Sem IA: explicar, alterar um requisito e depurar ao vivo |
| DSA e entrevista | À mão |

## Diagnóstico e mentoria

Use uma sessão por eixo conhecido. Para TS/Node, modele estados com união
discriminada e explique a ordem de execução de promises e timers. Para HTTP,
revise um contrato com paginação e autorização por recurso. Para SQL, explique
um join e verifique a integridade após uma transação. Para Python, escreva uma
função tipada com pytest. Para IA, preveja o que muda numa resposta ao alterar
prompt, contexto ou modelo, e meça. Em cada sessão, tente sozinho, execute o
teste ou mostre o resultado, explique a decisão em voz alta e altere um
requisito. Evidência autônoma permite seguir direto ao próximo ponto de
dificuldade; sem evidência, retome a unidade correspondente.

| Passo | Atividade | Evidência |
|---|---|---|
| Learn | Ler a seção necessária da fonte oficial e prever um comportamento | Previsão explicada |
| Specify | Escrever spec curta e critérios de aceite antes de gerar código | Spec no PR ou na issue |
| Build | Implementar (à mão ou com agente) e validar o caso de erro | Diff e teste independente |
| Review | Revisar como PR, inclusive o código gerado, e corrigir por impacto | Achado, reprodução e correção |
| Challenge | Alterar uma regra ou induzir uma falha controlada | Resultado observado e diagnóstico |
| Ship | Rodar os checks (testes, evals), registrar o contrato e demonstrar | CI, comando reproduzível ou deploy |
| Reflect | Defender a decisão e seus custos sem consultar a IA | Reflexão, confiança e próximo experimento |

O gate do painel continua sendo conquista: suíte verde, reflexão com pelo
menos 30 caracteres e confiança ≥3. Para progressão de nível, acrescente a
evidência do eixo, uma defesa oral sem IA e um cenário de `assessments/` por
estação (debugging, code review, system design ou mock interview). Registre o
link do teste, PR, ADR ou relatório na revisão semanal e atualize a
[matriz](../../SKILLS_MATRIX.md) só após observar a competência. O
[estado narrativo](../../PROGRESS.md) registra foco e próximos passos.

## Ritmos de estudo

Estimativa Júnior + Pleno: 750–940 h, antes do ajuste pelo diagnóstico,
incluindo projetos, revisão e avaliações. DSA (2 exercícios/dia) e inglês
(20 min/dia) ficam fora dessas horas. A cada quatro semanas, compare horas
planejadas e reais e recalcule a faixa pelos marcos restantes.

| Ritmo | Learn e Specify | Build e testes | Review, Challenge e Ship | Reflect e entrevista | Semanas até Pleno |
|---|---:|---:|---:|---:|---:|
| 6 h | 1 h | 2,5 h | 1,5 h | 1 h | 125–157 |
| 10 h | 1,5 h | 4 h | 3 h | 1,5 h | 75–94 |
| 15 h | 2 h | 6,5 h | 4,5 h | 2 h | 50–63 |

Comparado ao plano anterior, sai tempo de Build e entra tempo de Specify e
Review: é onde está o valor quando o agente escreve parte do código.

Em um bloco de quatro semanas: diagnóstico e spec na primeira, implementação
e testes na segunda, revisão e mudança de requisito na terceira, demonstração
e replanejamento na quarta. A distribuição entre trilhas segue o
[ADR 0007](../adr/0007-ai-engineer-ts-python.md): IA ~50%, Backend TS + Python
com dados ~25%, Arquitetura ~10%, Cloud AWS ~10%, React ~5%.

Busca de vaga começa na Estação 2 (`lv4`). A partir daí a trilha segue junto
com o trabalho, e problemas reais podem substituir o projeto-prova do eixo.
