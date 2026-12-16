# Plano de estudos por domínio

O objetivo do Forge é ganhar autonomia para construir, testar, operar e explicar
backends. Java/Spring é a stack profissional principal, aplicada no LedgerFlow.
TypeScript/NestJS é a segunda stack, com o TicketAtlas começando em Express e
passando por HTML/CSS/DOM antes de React. Use esta visão para escolher a entrega
da semana e o [roteiro de 540 dias](study-sessions.md) para escolher a próxima sessão.

## O que veio das referências

- Os seis quadros do roadmap da Jacque dão visibilidade aos mesmos sete domínios
  do início à produção. As prioridades mudam conforme a base do aluno e o projeto.
- O plano de 12 semanas é voltado a quem quer defender decisões de especialista.
  Ele usa um único projeto de cobrança para aplicar Java, dados, eventos,
  observabilidade e AWS. A semana tem teoria, laboratório, aplicação e revisão
  sem consulta. O Forge pode usar o mesmo formato desde a primeira regra de
  banco e reincorporá-lo ao LedgerFlow durante a etapa de produção.
  [Plano Tech Lead → Especialista](https://app.notion.com/p/Plano-de-Estudos-Tech-Lead-Especialista-AWS-Backend-3f1761823dd9816ea3f4e2fedfd1d10e)
- A tabela diária explicita tempo, material e entrega. O PDI liga objetivo,
  lacunas, meta prática com prazo e evidência, e revisões. Para o Forge, o
  resultado da sessão pode ser uma consulta, um teste, um diagrama ou uma
  explicação gravada. [Sessões de estudo](https://app.notion.com/p/9a9d8195c4184dd3ae4dc2debdc20fda?v=36fb7c8552ef4522b493d7b90213e6fc) ·
  [PDI](https://app.notion.com/p/PDI-Plano-de-Desenvolvimento-Individual-3f4761823dd981dfa02ff4d6643a5c8b) ·
  [Hub da Jacque](https://app.notion.com/p/Jacque_tech-34e761823dd980af8193e471c3a3969e)

## Os sete domínios ao longo da formação

| Domínio | Fundamentos e primeiro fluxo web | Backend em produção | Aprofundamento e evidência |
|---|---|---|---|
| DSA | Arrays, strings e complexidade. Duas tentativas curtas por semana na [trilha de programação competitiva em C++](algorithm-practice.md). | Mapas, busca, janelas, pilhas, filas, árvores e grafos. Explique por que escolheu a estrutura. | Heaps, backtracking, greedy e programação dinâmica. Use uma tentativa cronometrada e refaça uma variação sem consulta. |
| System Design | Desenhe o caminho navegador → API → PostgreSQL. Decida onde validar uma regra. | Compare SQL, cache e fila aplicando o mesmo requisito. Registre requisitos, falhas e trade-offs em ADR quando houver uma decisão relevante. | Estime tráfego e capacidade. Compare replicação, particionamento e consistência com um cenário de falha e um SLO. |
| Backend | JS/TS, Node, SQL, HTTP, Express e testes. Java começa em paralelo após o primeiro fluxo web. | Java puro, JDBC e HTTP antes de Spring no LedgerFlow. Evolua um módulo do TicketAtlas para NestJS. Aplique autenticação, autorização, transações e testes de integração. | Demonstre idempotência, timeout, retry, concorrência e observabilidade com um teste de falha e investigação pelo trace. |
| Cloud | Linux, processos, portas e ambiente local. Use Compose para entender como API e banco se conectam. | Imagem Docker, CI, deploy no GCP previsto no currículo, smoke test, rollback e restore. | Terraform, SLO, recuperação e custo. Compare AWS como extensão depois de operar um deploy de ponta a ponta. |
| IA / LLM | Python entra primeiro como ferramenta para automatizar dados e validar CSV/JSON sintético. | Integre LLM por API e construa RAG no TicketAtlas em TypeScript, com fontes e abstenção. Compare com o laboratório Spring AI. | Meça qualidade, custo e latência com um conjunto fixo de casos. Adicione ferramentas, MCP ou agentes quando houver tarefa e critérios de avaliação. |
| Projeto | Prepare o TicketAtlas com modelagem, API e formulário HTML/DOM antes de React. | Entregue uma funcionalidade testada por vez. No LedgerFlow, mostre uma regra financeira protegida por transação e teste. | Evolua o LedgerFlow com eventos e operação, ou use o capstone previsto. Apresente demo, ADR, trace, teste de falha, recuperação e custo. |
| Entrevistas | Explique a entrega da semana e uma falha em voz alta. Use um dos blocos de inglês para essa prática. | Alterne leitura de PR, debugging, uma história STAR e um desenho curto do próprio projeto. | Simule coding, backend, System Design e comportamental. Use o feedback para escolher a lacuna do próximo ciclo. |

Os assuntos e sessões estão na [matriz de 60 módulos](formation-map.md). Confira
a [auditoria de exercícios](module-audit.md) antes de planejar uma prática que
dependa de material pronto.

## Assuntos para explicitar quando a base chegar

| Prioridade proposta | Encaixe no Forge | Evidência sugerida |
|---|---|---|
| Fazer cedo: entrevistar a própria entrega | A partir de SQL e HTTP, reserve parte da revisão para defender uma decisão com perguntas de aprofundamento. | Explique sem consulta por que a regra de um chamado fica no banco ou na aplicação e mostre um caso de falha. |
| Aprofundar dados e distribuição | Em replicação, particionamento e consistência (m42/m53), explicite CAP, compare estratégias de sharding e discuta o que acontece quando um nó ou link falha. CAP e Saga já aparecem no [currículo avançado](senior-backend.md). | Diagrama e decisão escrita sobre qual operação tolera dado atrasado. Deixe CQRS e Event Sourcing para casos que justifiquem separar modelos ou reconstruir estado. |
| Dar nome a padrões avançados de DSA | Depois de árvores e BFS/DFS (m50), retome trie, union-find e ordenação topológica, já listados na [ementa de entrevistas](interview-preparation.md). | Escolha uma aplicação por padrão, como autocompletar, conectividade ou dependências entre tarefas, e explique complexidade e limites. |
| Comparar AWS com um deploy conhecido | Após o fluxo de operação de m38 e m55, use o exemplo da Jacque de ECS/Fargate, RDS, VPC/IAM e Terraform como estudo opcional. Kubernetes e operação multirregional cabem em aprofundamentos orientados por requisitos. | ADR com desenho, custo estimado, rollback, restore e plano de remoção dos recursos. A decisão de abrir um segundo deploy vem depois da comparação. |

## Próximo ciclo de quatro semanas

No painel, abra **Plano da semana** para ver uma meta em cada uma das sete
frentes. A carga é distribuída nas horas técnicas do Forge, e o inglês por voz
tem seu bloco diário. Use **Rotação de unidades** para variar a prática dentro
de Backend, seguindo o plano de cada semana.

**Meta proposta para o PDI.** Em quatro semanas de estudo, conseguir explicar
o modelo de um chamado, demonstrar uma regra no PostgreSQL e rastrear uma
requisição HTTP com uma resposta de sucesso e uma falha. Use esta meta como
revisão da base para implementar o TicketAtlas.

| Semana | Sessões de referência | Entrega mínima para a revisão |
|---|---|---|
| 1 | Retome no Dia 16. Pratique recortes de `js-09`, `js-12`, `ts-01`, `sql-01` e `sql-02`. | Registre uma operação aceita e uma rejeitada por constraint. Explique qual regra o banco protege. |
| 2 | Dias 20–23. Contrato de criação, erros, async e consulta com join. | Esboce uma requisição válida e outra inválida. Mostre a consulta que associa um chamado ao responsável. |
| 3 | Dias 24–30. DNS, URL, status, JSON e falhas no cliente HTTP. | Capture uma resposta normal e uma falha. Explique se a falha veio da rede ou da API. |
| 4 | Dias 31–36. Servidor HTTP nativo, roteamento, validação e CRUD didático. | Demonstre uma rota com entrada válida e teste uma entrada inválida. Use a entrega para decidir o primeiro recorte do TicketAtlas em Express, a partir do Dia 37. |

As semanas são janelas de referência. Se uma sessão precisar de mais tempo,
retome-a e redefina a entrega da semana. Conte DSA dentro das 15 horas técnicas
de referência, com duas práticas de 20–30 minutos. Reserve 30 minutos do
último bloco técnico para `REVIEW_SEMANA`. Mantenha os 20 minutos diários de
inglês por voz à parte. Registre o progresso real no painel.

Na revisão, escolha uma entrega, anexe a evidência e faça até cinco perguntas
sem consulta sobre regra, falha, teste, alternativa e próxima lacuna. A cada
quatro semanas, revise a meta e ajuste o próximo ciclo em uma linha.

| Data da revisão | Meta e lacuna atual | Evidência da tentativa | Próxima decisão |
|---|---|---|---|
| A preencher | Exemplo: distinguir restrição de banco de validação na API | Teste ou consulta com uma tentativa válida e outra rejeitada | Revisar a restrição ou avançar para o contrato HTTP |
