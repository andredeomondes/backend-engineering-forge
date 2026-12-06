# Matriz de cursos e prática

## Progressão de fundamentos e DevOps

A [matriz gradual de fundamentos, Linux e operação](foundations-and-operations.md)
organiza os assuntos por dependência, com aula curta, missões, projeto guiado,
variação própria e evidência. Usa as grades públicas do Boot.dev como referência
e mantém Java/Spring e TypeScript/NestJS como stacks profissionais.
Inclui Linux desde o início, cliente/servidor HTTP, laboratório em C e operação
progressiva até CI/CD, observabilidade e cloud. Os novos laboratórios estão
catalogados e distribuídos em sessões no roteiro; aulas completas serão preparadas
conforme o avanço, sem alterar IDs nem presumir exercícios prontos.

## Referências por stack

Análise das grades públicas dos instrutores. Os tópicos abaixo são uma
síntese. Use até 10 minutos de vídeo ou leitura para a tarefa do dia. Com
aulas mais longas, selecione um trecho ou leia a documentação. A assinatura
de cursos é opcional.

| Competência | Grade consultada | Conteúdos em ordem de prática | Aplicação no roteiro |
|---|---|---|---|
| JS, TS e Express | [JavaScript e TypeScript — Miranda e Calogi](https://www.udemy.com/course/curso-de-javascript-moderno-do-basico-ao-avancado/) | lógica e funções → arrays/objetos e assincronismo → tipagem e API REST | Dias 15–42. Aproveite Express e validação. Use PostgreSQL no projeto. |
| Node/Express (EN) | [NodeJS — Academind](https://www.udemy.com/course/nodejs-the-complete-guide/) | runtime e servidor HTTP → Express e middleware → dados, REST e autenticação | Dias 21–42 e 154–163. Compare servidor nativo e rota Express. |
| NestJS | [NestJS para REST API](https://www.udemy.com/course/nestjs-curso-completo-rest-api-typeorm-jwt-e-mais/) | módulos, controllers, providers → TypeORM e DTOs → JWT e testes | Dias 67–94, 164–173 e 225. Evolua um módulo do TicketAtlas. |
| SQL (EN) | [The Complete SQL Bootcamp — Jose Portilla](https://www.udemy.com/course/the-complete-sql-bootcamp/) | consultas e filtros → agregações → joins → tabelas e constraints | Dias 16–41, 92, 109 e 135–145. O Forge acrescenta locks e EXPLAIN com os projetos. |
| React web | [React JS 19 e Next.js 15](https://www.udemy.com/course/curso-de-reactjs-nextjs-completo-do-basico-ao-avancado/) | projeto React/Vite/TS com componentes, hooks e rotas; Next.js em etapa própria | Dias 62–66 e 204–209. Aplique a parte de React/Vite à interface existente. |
| React (EN) | [The Ultimate React Course — Jonas Schmedtmann](https://www.udemy.com/course/the-ultimate-react-course/) | componentes e estado → efeitos e consumo de dados → roteamento → Next.js | Use estado e efeitos na lista, formulário e detalhe do TicketAtlas. |
| Java Core | [Java COMPLETO — Cod3r](https://www.udemy.com/course/fundamentos-de-programacao-com-java/) | tipos e controle → classes → arrays/coleções → OO, exceções e generics | Dias 89–95, 159 e 162. Modele contas e escreva testes em JUnit. |
| Spring e deploy | [Spring Boot REST APIs do zero à nuvem](https://www.udemy.com/course/restful-apis-do-0-a-nuvem-com-springboot-e-docker/) | REST → Spring, persistência, segurança e testes → Docker e cloud | Dias 106–110, 166–170 e 237–246. Compare o pipeline do Forge em Jenkins. |
| Spring (EN) | [Spring Boot & Hibernate for Beginners — Chad Darby](https://www.udemy.com/course/spring-hibernate-tutorial/) | Spring Core e DI → JPA/Hibernate → REST e segurança | Use os recortes de DI, persistência e autorização no LedgerFlow. |
| RAG TypeScript (EN) | [LangChain with TypeScript](https://www.udemy.com/course/langchain-with-typescript/) | chamada ao modelo, recuperação e RAG, ferramentas e agentes | Dias 252–259. Teste busca, fontes e fallback. Agentes ficam para outro ciclo. |
| RAG Java (EN) | [Build AI-Driven Apps with Java](https://www.udemy.com/course/build-ai-driven-apps-with-java-spring-ai-rag-agents/) | Spring AI → embeddings/pgvector → RAG e tool calling | Dias 260–266. Compare com o mesmo conjunto de guias sintéticos e teste o job Java. |
| Jenkins (EN) | [Learn DevOps: CI/CD with Jenkins](https://www.udemy.com/course/learn-devops-ci-cd-with-jenkins-using-pipelines-and-docker/) | Jenkinsfile, pipeline Java/Maven, Docker e entrega | Dias 237–246. Prove que falha de teste bloqueia a entrega. |
| Salesforce/Apex | [Apex do Zero ao Profissional](https://www.udemy.com/course/apex-do-zero-ao-profissional/) | ambiente Salesforce → Apex → SOQL, DML e triggers | Dias 268–270 e 280. Use um Case de teste e deixe trigger como exploração isolada. |
| Salesforce (EN) | [Salesforce Administrator Fundamentals](https://www.udemy.com/course/salesforce-administrator-fundamentals-a-complete-guide/) | objetos, permissões, Case Management e Flow | Dia 268. Configure o mínimo necessário para o laboratório. |
| MuleSoft | [Mulesoft — Do zero à Certificação](https://www.udemy.com/course/mulesoft-do-zero-a-certificacao/) | API-led → Anypoint → desenho de APIs → Studio e transformação | Dias 271–273. Desenhe contratos e mapeie o chamado. |
| MuleSoft (EN) | [MuleSoft 4.X Complete Guide](https://www.udemy.com/course/mule-4x-indepth-beginner-to-expert-with-real-time-use-cases/) | setup → primeiro app e debugging → transformação e tratamento de erros | Dias 271–279. Implemente uma integração pequena e demonstre falha e reenvio. |
| MuleSoft e CRM | [Mulesoft: Integrando com a Salesforce](https://www.udemy.com/course/mulesoft-integrando-com-a-salesforce/) | DataWeave e chamadas à API Salesforce | Dias 273–278. Sincronize o Case e teste efeito único. |

## Vídeos com início e parada

Veja o [mapa de vídeos e projetos](guided-videos.md): JavaScript e React do
SuperSimpleDev, Task Tracker/Blog/Event Ticket do DevTiro e filmes/arquivos do
JS Mastery, com catálogo de vídeos em React e arquivos só após Next.js. Os links e horários também aparecem no material do dia no painel.

## Como as grades mudam a ordem

Nos cursos internacionais consultados, Node passa do runtime e HTTP para
rotas e persistência, React passa de componentes e estado para efeitos e
rotas, e Spring trabalha injeção, persistência, REST e segurança. O Forge
aplica essas dependências em dois projetos e alterna SQL, testes e interface
desde os primeiros ciclos. Next.js pode entrar depois de React conforme
uma necessidade do projeto.

Para integração corporativa, configure um Case, valide o contrato, transforme
o payload e trate a falha antes de demonstrar a sincronização. SOQL, DML e
triggers são prática opcional separada. O laboratório também funciona com um
CRM simulado. Jenkins entra depois de os testes rodarem localmente.

Para IA, pratique saída estruturada e falhas do provedor. Depois compare
recuperação textual e vetorial, respostas com fontes e abstenção nas duas
linguagens. Calcule prazos e valores no código e use o modelo para resumir
resultados. Documente a evidência nas [competências](../../SKILLS_MATRIX.md).


HTML, CSS, DOM e eventos entram nos dias 43–56 com [MDN e prática própria](browser-foundations.md). Vídeos e projetos guiados de fim de semana são apoio opcional. Faça uma variação sem copiar antes de usar React.
