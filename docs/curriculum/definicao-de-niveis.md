# Definição de pronto: Júnior → Pleno → Sênior (AI Engineer, era da IA)

Status: **aceita** pelo [ADR 0008](../adr/0008-niveis-por-evidencia-era-ia.md) (2026-12-06). Substitui os critérios de
nível de `competency-levels.md` e a "Definição de Pronto de Pleno" citada em
`SKILLS_MATRIX.md`. Alinhada ao [ADR 0007](../adr/0007-ai-engineer-ts-python.md).

## Premissa: o que muda com IA

Escrever código ficou barato. Ficou caro, e é isso que o mercado paga:

1. **Especificar**: transformar um problema vago em spec, critérios de aceite e plano.
2. **Verificar**: provar que funciona (testes, evals, métricas). Código gerado sem
   verificação é dívida.
3. **Ler e julgar código**: revisar o que a IA ou outra pessoa escreveu e achar
   o risco real.
4. **Depurar e operar**: quando quebra em produção, a IA não tem o contexto; você tem.
5. **Arquitetar e decidir**: custo, latência, segurança, limites de serviço.
6. **Comunicar**: com time, cliente e negócio (núcleo do FDE).

### Papel do código à mão

Não é o produto final, é o **instrumento de aprendizado e de julgamento**.
Ninguém revisa bem o que não saberia escrever.

| Fase | Regra |
|---|---|
| Aprendendo um conceito | Primeira tentativa sem IA; IA só como tutor (dicas, não solução) |
| Construindo projeto | IA gera; você especifica antes e verifica depois (teste independente) |
| Defesa / gate | Sem IA: explicar, alterar um requisito e depurar ao vivo |
| DSA e entrevista | À mão; entrevistas ainda cobram live coding |

Meta: escrever à mão **o suficiente para julgar**, gerar com IA **o suficiente
para entregar**.

## Eixos e evidências por nível

Cada célula é uma evidência observável. Nível atingido = todas as evidências
do eixo, com defesa sem IA.

| Eixo | Júnior | Pleno | Sênior |
|---|---|---|---|
| **Especificar** | Segue spec pronta e pergunta quando falta algo | Escreve spec, critérios de aceite e estimativa a partir de problema vago | Escreve RFC que outros executam; corta escopo com base em risco e custo |
| **Construir com IA** | Usa agente de código com AGENTS.md; entende cada linha que aceita | Monta contexto (skills, MCP, specs) para o agente entregar feature ponta a ponta | Define padrões de uso de IA do time: o que pode ser gerado, como é revisado |
| **Verificar** | Testes unitários e de integração para sua feature | Evals de LLM no CI; mede antes/depois com número (precisão, custo, p95) | Estratégia de qualidade do sistema: o que testar, o que observar, o que aceitar |
| **Ler e revisar** | Explica código que não escreveu | Revisa PR (humano ou IA) apontando bug, segurança e manutenção | Revisa design e arquitetura; ensina critério de revisão |
| **Depurar e operar** | Corrige bug com stack trace e logs | Acha causa de incidente por logs/traces; escreve runbook e postmortem | Define SLOs, conduz incidente, previne a classe do problema |
| **Sistemas de IA** | Integra LLM com saída validada, streaming, retry | RAG com citação, agente com tools e guardrails, memória; sabe quando não usar LLM | Arquitetura de IA multi-tenant: gateway, roteamento de modelos, orçamento, avaliação contínua, LGPD |
| **Backend e dados** | API REST, SQL com joins, React consumindo a API | Auth, filas, cache, transações e migrations sem downtime | Consistência, escala, evolução de contratos entre times |
| **Cloud** | Deploy guiado (container + CI) | IaC (Terraform), segredos, observabilidade, rollback | Custo (FinOps), DR com restore provado, desenho multi-ambiente |
| **Segurança** | OWASP Top 10 básico | OWASP LLM Top 10: prompt injection, vazamento, tool abuse | Threat model do sistema; supply chain; resposta a incidente |
| **Cliente / FDE** | Faz demo do próprio projeto | Levanta requisitos com usuário e integra com sistema externo (webhook, API, SSO) | Lidera implantação no cliente; traduz problema de negócio em arquitetura |
| **Comunicar e liderar** | Explica decisão em ADR | Defende decisões em inglês; orienta júnior | Influencia direção técnica; comunica risco a não técnicos |

## Onde cada nível é treinado na trilha

| Nível | Trilha | Projeto-prova |
|---|---|---|
| Júnior | `lv1`–`lv2` (Fundamentos, Estação 1) | TicketAtlas no ar com auth, Docker, testes e chat com IA |
| Pleno | `lv3`–`lv5` (Python, Estações 2 e 3) | Cérebro de IA com evals no CI e App de treino com MCP, gateway e multi-tenant |
| Sênior | `lv6` (Horizonte 2) + trabalho real | Capstone com SLO, incidente, DR, RFC e revisão de terceiros |

## Plausibilidade (honesta)

- **Competência** pode ser construída aqui; **título** depende de experiência
  real. Referência de mercado: pleno com 2–4 anos de atuação, sênior com 5+.
- IA comprime o tempo de aprender a construir; não comprime o tempo de viver
  incidentes, clientes e decisões erradas. Esses só vêm com trabalho.
- Plano: buscar vaga a partir da Estação 2; seguir `lv5`–`lv6` junto com o
  trabalho, usando os problemas reais como projeto-prova.
- Ritmo de referência: 10 h/semana ≈ 500 h/ano. `lv1`–`lv5` em 1,5–2,5 anos.

## Gates

Gate do painel (suíte verde + reflexão + confiança) continua. Para nível,
acrescentar por estação um cenário de `assessments/`:

| Tipo | Exemplo |
|---|---|
| Debugging | RAG começa a citar fonte errada após mudança de chunking |
| Code review | PR gerado por IA com SQL injection e N+1 escondidos |
| System design | Suporte com IA para 50 clientes, orçamento fixo de tokens |
| Mock interview | Pitch de 5 min do projeto + 30 min de perguntas em inglês |
