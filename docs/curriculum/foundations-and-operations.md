# Progressão de fundamentos, Linux e operação

Estado: **matriz planejada**, com objetivos e evidências; não representa
aulas ou exercícios já preparados. Java/Spring é o backend principal e
TypeScript/NestJS a segunda stack. React atende a interface; Python apoia
automação e IA; C é um laboratório de memória e protocolos.

## Referências e adaptação

Grades oficiais consultadas em 22/11/2026:

- [Backend TypeScript — Boot.dev](https://www.boot.dev/paths/backend?tech=python-typescript): Linux/Git cedo, projetos intercalados, memória em C e cliente HTTP antes de servidor.
- [DevOps — Boot.dev](https://www.boot.dev/paths/devops): programação e terminal antes de containers, observabilidade, cloud e entrega contínua.
- [Memória em C](https://www.boot.dev/courses/learn-memory-management-c): structs, ponteiros, stack/heap e gerenciamento de memória.
- [Protocolo HTTP em Go](https://www.boot.dev/courses/learn-http-protocol-golang): bytes, TCP, interpretação de requisições e construção de respostas.

A organização abaixo adapta essas referências aos projetos do Forge. O
servidor HTTP em C é uma proposta nossa; o curso de protocolo consultado usa
Go. A cloud de prática continua GCP. GitHub Actions introduz CI; Jenkins
reaplica o fluxo depois. Go e .NET seguem opcionais.

## Estrutura de cada módulo

1. Aula curta com conceito, analogia, aplicação e visual Mermaid/Excalidraw.
2. Missões pequenas: prever resultado, implementar, testar e depurar.
3. Projeto guiado que integra os conceitos.
4. Variação própria com requisitos e critérios, sem solução pronta.
5. Revisão: explicar sem IA, investigar uma falha e registrar evidência e resumo A4.

Alterne assuntos conforme o projeto ativo. Linux, algoritmos e inglês
reaparecem durante os projetos; não é necessário terminar todo Linux antes
de programar. Inglês por voz mantém 20 minutos por dia. As evidências
orientam mentoria e conquista, sem bloquear unidades. Prepare exercícios
somente para a unidade atual e até duas seguintes.

## Matriz em ordem de dependência

Os números indicam progressão, não novas fases ou IDs de unidades. Etapas
em paralelo são explicitadas na coluna de entrada.

| Etapa | Assuntos em sequência | Entrada e dependências | Projeto guiado → variação própria / evidência |
|---|---|---|---|
| 1. Linux e terminal I | WSL/Linux; caminhos/arquivos; consulta; stdin/stdout/stderr; pipes/redirecionamento; env; ajuda e exit codes | Desde a Fase 0, em pequenas práticas | Filtrar log → adaptar para outro formato e explicar o pipeline |
| 2. Git e depuração | status/diff; commits; branches; merge/conflitos; remotes/PR; .gitignore; stack trace, breakpoints e testes | Desde a primeira mudança de código | Versionar CLI → resolver conflito e reproduzir bug com teste |
| 3. Programação e CLI | JS/TS: funções, coleções, erros, módulos, async; argumentos/arquivos; Python básico aplicado | Alternar com Linux/Git; Python nos dias 154–163 já previstos | Analisador de chamados em arquivo → aceitar outro relatório e testar entrada inválida |
| 4. Cliente HTTP | DNS; URL/path/query; TCP versus HTTP; métodos/status; headers; JSON; HTTPS; curl/fetch; timeout e validação em execução | JS assíncrono; aprofundar o dia 31 e o fetch do dia 54 | Cliente para API local → consultar outro recurso e distinguir erro HTTP, rede e payload |
| 5. Dados e algoritmos | SQL: modelo, constraints, CRUD, joins, transações e índices; DSA: custo, busca, ordenação, pilhas/filas/maps | SQL desde o início; algoritmos em paralelo no painel existente | Consultas e busca em memória → justificar resultados, limites e custo |
| 6. Servidor sem framework | node:http; método/rota; leitura do corpo; JSON; validação; limites; respostas e testes | Cliente HTTP e TS básico; ampliar node-06 antes de aprofundar Express | Mini CRUD em memória → adicionar regra e testar 400/404 e caminho feliz |
| 7. Primeiro fluxo web | Express; PostgreSQL; HTML/CSS/DOM/eventos; fetch; React; formulário/lista/detalhe | Servidor básico; ponte dos dias 43–56 antes de React | TicketAtlas → implementar um novo filtro sem copiar tutorial |
| 8. C e memória | Compilação/linkedição; tipos, arrays/strings; structs; ponteiros; stack/heap; malloc/free; ownership; debugger/sanitizers | Primeiro fluxo TicketAtlas compreendido e prática de CLI | CRUD no terminal com arquivo → tratar erro de arquivo e explicar alocação/liberação |
| 9. TCP e HTTP em C | socket/bind/listen/accept; leitura/escrita parcial; bytes; linha/headers/corpo; Content-Length; respostas e fechamento | C básico/memória e cliente/servidor HTTP | /health → CRUD HTTP pequeno; testar requisição fragmentada e entrada inválida |
| 10. Backends profissionais | Java Core, coleções, exceções, Maven/JUnit; Spring/DI/JPA/transações; NestJS/módulos/providers; autenticação/autorização | Java após o primeiro fluxo web, em paralelo a NestJS; não espera C | LedgerFlow e TicketAtlas → mudar regra, provar atomicidade e negar acesso indevido |
| 11. Linux e operação II | Usuários/grupos; permissões; processos/sinais; portas; pacotes; Bash; SSH; systemd/logs; DNS e proxy reverso/TLS | API executável; operar o processo antes de automatizar deploy | API em Linux local/VM → diagnosticar porta ocupada, permissão negada e serviço que não inicia |
| 12. Containers | Imagem/container; Dockerfile; layers; multi-stage; usuário sem root; env/secrets; volumes; redes; Compose/healthcheck | Processo/dependências compreendidos; Compose do banco pode ser usado antes como ferramenta guiada | API + banco → reconstruir ambiente limpo e provar persistência após recriação |
| 13. CI/CD | Lint/testes/build; GitHub Actions; artefatos; secrets; Jenkinsfile/Maven; deploy, smoke e rollback | Testes/build locais reproduzíveis, depois containers | Pipeline em Actions → reaplicar em Jenkins e provar bloqueio com teste quebrado |
| 14. Observabilidade e recuperação | Logs estruturados/correlação; métricas/traces; health/readiness; alertas; backup/restore; investigação | Logs desde cedo; aprofundar após CI e deploy local | Seguir requisição e restaurar dados sintéticos → reproduzir falha e escrever runbook/postmortem |
| 15. Cloud e infraestrutura | GCP: IAM, redes, compute/container, banco, objetos, secrets e orçamento; Terraform após deploy manual; Kubernetes como extensão | Container, pipeline e diagnóstico básico | Deploy em sandbox → recriar parte com IaC, rollback e restore; Kubernetes mediante caso de uso |
| 16. Integrações, IA e autonomia | Redis; RabbitMQ/Kafka conforme necessidade; retries/idempotência/outbox; automação Python/TS/Java; RAG/fontes/evals/permissões; CRM opcional | Reaproveitar marcos existentes; scripts começam na etapa 3; integrações evoluem em paralelo à operação | Job/RAG em TicketAtlas e lab Spring AI → testar falha, repetição e abstenção; mudança própria com README/demo |

## Limites e encaixe no roteiro

O servidor C começa com um subconjunto didático de HTTP/1.1: uma requisição
por conexão, corpo com Content-Length, limites explícitos e fechamento.
Métodos/encodings não suportados recebem rejeição documentada. TLS, HTTP/2,
parser completo, concorrência e produção ficam fora da primeira entrega.
SQLite e um garbage collector próprio são extensões possíveis após a base.
Relacione memória em C a Java/JS sem equiparar seus modelos de execução.

O roteiro foi ampliado para 540 sessões: 498 de núcleo e 42 de aprofundamento.
Os novos assuntos têm tópicos e briefs por dia, com 2 h técnicas por sessão e
3 h a cada sétima. Inglês permanece à parte. As 379 atividades anteriores
foram preservadas por identidade; suas marcações migram para o novo número.
Consulte a [matriz completa](formation-map.md) para as sessões relacionadas.

Cada laboratório pede execução reproduzível, caso de erro, explicação e
variação própria. São critérios de evidência, não conteúdo já entregue.
