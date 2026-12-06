# Plano profissional e ciclo de aprofundamento

Fonte canônica: [matriz de 60 módulos](formation-map.md), [roteiro diário](study-sessions.md)
e formation-plan.json. O plano atual tem **540 sessões**: **498 de núcleo
(1.067 h técnicas)** e **42 de aprofundamento (90 h)**. Total: **1.157 h técnicas**
e **180 h de inglês por voz**, 20 min por dia. Não é promessa de cargo ou prazo civil.

Use seis sessões de 2 h e uma de 3 h por ciclo semanal. A sessão pode continuar
no próximo encontro quando houver dificuldade. Uma revisão ou prática de DSA
substitui parte da prática do dia, em vez de acrescentar carga sem planejamento.

| Marco | Sequência e evidência |
|---|---|
| Ambiente e fundamentos | Linux/Git desde o início, JS/TS/SQL em rotação, cliente HTTP e CRUD nativo antes de Express |
| Primeiro fluxo web | HTML/CSS/DOM nos dias 43–56, TS aplicado, React a partir do dia 62 e TicketAtlas completo |
| Java antes de Spring | Linguagem, OO, biblioteca, Maven/JUnit e concorrência; JDBC/HTTP e DI manual antes de Spring no dia 106 |
| Fundamentos de sistemas | CRUD em C, memória e subconjunto HTTP por TCP; execução separada dos avanços Java/Nest |
| Operação gradual | Linux operacional, Docker, Actions antes de Jenkins, métricas, restore e cloud; Terraform após deploy compreendido |
| Integrações e IA | Identidade local/OIDC, Spring–Nest, um broker implementado e outro comparado, Python cedo, RAG e evals em TS/Java |
| Aprofundamento | Dias 499–540: performance, SRE, banco, segurança, recuperação, system design e liderança |

Projetos centrais: TicketAtlas e LedgerFlow. C e Java sem Spring são laboratórios
com escopo limitado. Os demais projetos são catálogo para escolha e ciclos
posteriores. Go, .NET, Angular, mobile, SAP, Kubernetes e IA especializada têm
sequências opcionais, sem obrigar todos os ecossistemas.

O currículo é aberto. Evidências e selo orientam a revisão e nunca bloqueiam
unidades. Material completo é preparado para a unidade atual e até duas seguintes.
O inventário registra arquivos preparados, não desempenho do estudante.

## Laboratórios planejados

| Laboratório | Projeto e dependência | Evidência de aceite |
|---|---|---|
| Autenticação local | TicketAtlas e LedgerFlow após CRUD e testes de integração | Hash via biblioteca, sessão e cookie seguro, JWT, rotação e revogação; explicar fluxos OAuth 2.0/OIDC. Testar papéis, atributos, ownership e tenants. |
| Better Auth | TicketAtlas depois da autenticação local | Comparar sessões, login social de sandbox, vinculação de contas e autorização pelos guards e políticas do NestJS. Validar compatibilidade antes de fixar o adaptador. [Integração NestJS](https://better-auth.com/docs/integrations/nestjs) |
| Keycloak | LedgerFlow após Spring Security local | Comparar responsabilidades de Spring Security e IdP. Usar OIDC, JWT/JWKS, issuer, audience, roles e scopes. Comparar SSO e Client Credentials com delegação e token exchange. [Spring Security](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html) · [Keycloak](https://www.keycloak.org/securing-apps/oidc-layers) |
| Serviços Java e TypeScript | Extrair um consumidor NestJS do fluxo do LedgerFlow após justificar fronteira por ADR | Compose com PostgreSQL e Keycloak, REST versionado, protótipo gRPC, broker por requisito, outbox e inbox, timeout, retry, circuit breaker e trace. Cada serviço valida audiência e autorização e usa credencial apropriada. Testar falha local e recuperação. [gRPC](https://grpc.io/docs/what-is-grpc/core-concepts/) · [OpenTelemetry](https://opentelemetry.io/docs/) |
| Python aplicado | Primeiro CSV sintético nos dias 66–75; processamento de guias e scripts operacionais nos dias 293–299 | Script com fixtures e teste; processar arquivo/dados e validar integração HTTP com timeout. Compare o custo de manutenção com Node. [Biblioteca padrão](https://docs.python.org/3/library/) |
| IA e agentes | TicketAtlas para triagem e RAG; LedgerFlow para comparação em Spring AI | API direta antes de framework; saída estruturada, streaming, recuperação autorizada, fontes, evals, custo e versionamento. MCP local, ferramentas de escopo mínimo, validação, orçamento, auditoria e aprovação humana. [Spring AI](https://docs.spring.io/spring-ai/reference/) · [MCP](https://modelcontextprotocol.io/specification/latest) |
| Operação e IA assistida | Ambos os projetos | GitHub Actions, deploy GCP em sandbox, smoke, rollback, restore e postmortem. Especificar alteração, testar independentemente, revisar PR e defender o trade-off sem IA. [Cloud Run](https://docs.cloud.google.com/run/docs) |

Os laboratórios são briefs. Código, dependências e testes específicos entram
quando o estudante chegar ao marco. Versões devem ser verificadas nessa etapa.

