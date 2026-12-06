# Roteiro de 379 dias

O núcleo reserva **15 horas técnicas por semana**: seis sessões de 2 h e uma
de revisão de 3 h a cada 7 dias. O dia 379 tem 2 h. Total previsto:
**812 h técnicas**, mais **126 h 20 min de inglês** (20 min por dia).
Planeje pausas e retome pelo primeiro dia pendente.
Veja [trimestres e critérios](professional-year.md).

## Como estudar

Use 10 min de revisão e 20 min de teoria. Dedique o restante do tempo técnico
à prática, aos testes e ao registro. Faça o inglês à parte: 2 min de preparação,
15 min de conversa e 3 min de correções. O painel gera o prompt do dia.
Tente primeiro e resolva uma variação sem copiar.

Em cada dia, reserve os últimos 10 minutos da prática para a folha A4.
Veja o [guia de teoria e classificador](theory-notebook.md) e abra **Teoria e
resumo A4** em **Dia atual** ou **Roteiro**. Registre conceito, visual,
aplicação e evidência. Atualize a folha existente quando retomar o assunto.

As atividades anteriores permanecem no roteiro. Dias antigos a partir de 17
avançaram 14 posições. O painel migra as marcações para as mesmas atividades.
A ponte ocupa os dias 17–30 e React começa no dia 31.
Veja as [aulas e objetivos da ponte](browser-foundations.md). Use o tempo adicional para consolidar o projeto.
Nos dias 66–75, compare a leitura de arquivos em Node com um script Python
sobre CSV sintético. Use a [matriz de cursos](course-matrix.md) como apoio.
Consulte os [vídeos e projetos com início e parada](guided-videos.md):
SuperSimpleDev, os três DevTiro e os recortes do JS Mastery estão ligados aos
dias correspondentes, também em **Teoria e resumo A4** no painel.
MuleSoft e Salesforce, nos dias 155–169, são opcionais. Use o CRM simulado
ou retome pendências dos projetos.

## Dias 1–10 · Fundamentos em rotação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 1 | Em `js-09`, tente uma missão de seleção com `filter` ou `find`. | Desenhe os dados de um chamado. Rode o teste da missão e explique quando usaria cada método. Vídeos com início e parada em Teoria e resumo A4. | Present simple: Introduce yourself and explain what filter does. |
| 2 | Em `sql-01`, pratique tabela, chave e constraint. | Volte à `js-09` e tente transformar uma lista de chamados. Explique qual regra fica no banco. | There is / there are: Describe the fields in a support ticket. |
| 3 | Em `ts-01`, pratique inferência e parâmetros tipados. | Rode uma missão da `js-09`. Explique uma diferença entre erro de tipo e erro em execução. Vídeos com início e parada em Teoria e resumo A4. | I use … to …: Explain why you add a type annotation. |
| 4 | Em `sql-02`, consulte registros com filtro e ordenação. | Em `js-09`, pratique agregação e compare o resultado de uma consulta com o de uma lista em memória. Vídeos com início e parada em Teoria e resumo A4. | Comparatives: Compare a SQL query with filtering an array. |
| 5 | Em `ts-02`, modele chamados e status possíveis. | Rode a suíte da `js-09` e retome uma missão que precisou de dica. Vídeos com início e parada em Teoria e resumo A4. | Past simple: Tell me how you solved a JavaScript exercise. |
| 6 | Em `js-12`, leia e trate erros. | Esboce o contrato de criação de chamado, incluindo resposta para entrada inválida. | If …, then …: Explain what happens when the request is invalid. |
| 7 | Em `js-18` e `js-19`, acompanhe callback e Promise. | Em `node-01`, preveja a ordem de mensagens e confira executando. Vídeos com início e parada em Teoria e resumo A4. | First / then / finally: Predict the order of callbacks and promises. |
| 8 | Em `js-20` e `js-22`, trate sucesso e rejeição com async/await. | Em `sql-03`, faça uma consulta ligando chamado e responsável. Vídeos com início e parada em Teoria e resumo A4. | When / while: Describe what the app does while a request is pending. |
| 9 | Em `node-02`, pratique módulos e configuração de ambiente. | Em `ts-03`, represente dois resultados possíveis e explique como o código distingue os casos. Vídeos com início e parada em Teoria e resumo A4. | Can / cannot: Explain which states a ticket can have. |
| 10 | Em `node-06`, observe método, rota e status no HTTP nativo. | Descreva uma requisição válida e uma inválida para o TicketAtlas. | Question forms: Ask me about an HTTP request and its response. |

Se o dia 7 ou 8 ficar longo, trate cada unidade como uma sessão. Use
`js-21` e `js-23` em retornos curtos quando praticar concorrência e event loop.

## Dias 11–16 · API Express do TicketAtlas

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 11 | Crie em Express uma rota para listar chamados em memória. | Inspecione método, status e corpo da resposta pelo terminal. | Present simple: Describe what the list endpoint returns. |
| 12 | Crie a rota de abertura de chamado. | Escreva um teste para título ausente e veja a falha antes de corrigir. | Must / should: Explain what a user must provide to open a ticket. |
| 13 | Implemente uma transição de status. | Revise `ts-03` e teste uma transição recusada. | Allowed to: Describe a valid and an invalid status change. |
| 14 | Modele e versione o schema de chamados em PostgreSQL. | Em `sql-07`, pratique a parte de migrations. Reserve paginação para o dia 61. | Because / so: Explain why you added a database constraint. |
| 15 | Persista abertura e listagem de chamados. | Reaplique filtro e ordenação de `sql-02` e rode o teste da rota. | How many / how much: Discuss filters, ordering and the number of results. |
| 16 | Refaça uma rota simples sem copiar a anterior. | Mude uma regra, ajuste o teste e explique a falha que encontrou. | Past simple: Walk me through a bug you fixed. |

## Dias 17–30 · Ponte de HTML, CSS, DOM e eventos

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 17 | HTML semântico: primeira página | Crie uma página de pedra, papel e tesoura com título, explicação, três botões e uma área de resultado. Confira a estrutura no inspetor. Sem lógica de jogo ainda. Vídeos com início e parada em Teoria e resumo A4. | Describe the purpose of each element. |
| 18 | CSS essencial e box model | Aplique seletores, cores, espaçamento e borda. Compare margin e padding no inspetor. Faça um resumo A4 com o desenho de uma caixa. Vídeos com início e parada em Teoria e resumo A4. | Explain margin and padding. |
| 19 | Layout com Flexbox ou Grid | Organize as escolhas do jogo e teste a página a 360 e 1280 pixels. Garanta foco visível e botões utilizáveis pelo teclado. | Describe how the layout changes on a small screen. |
| 20 | JavaScript no navegador | Conecte um arquivo JS à página, observe console e carregamento com defer. Compare o ambiente do navegador com Node. | Compare browser JavaScript with Node. |
| 21 | DOM: ler e alterar a página | Selecione a área de resultado e altere seu textContent. Faça a página mostrar uma mensagem a partir de um dado. Vídeos com início e parada em Teoria e resumo A4. | Explain how data becomes visible text. |
| 22 | Eventos de clique | Associe uma ação a cada escolha e mostre qual botão foi usado. Teste também com teclado. Vídeos com início e parada em Teoria e resumo A4. | Explain what happens after a click. |
| 23 | Jogo: regra de uma rodada | Escreva uma função que receba as duas escolhas e devolva empate, vitória ou derrota. Teste as nove combinações sem envolver a tela. Vídeos com início e parada em Teoria e resumo A4. | Explain the outcome of a round. |
| 24 | Jogo: conectar escolha e resultado | Sorteie a escolha do computador e conecte a regra da rodada à interface. Registre escolha e resultado para depurar. Vídeos com início e parada em Teoria e resumo A4. | Walk through one complete round. |
| 25 | Jogo: placar e reinício | Mantenha o placar em um objeto e atualize a tela após cada rodada. Reinicie estado e resultado com um botão. Vídeos com início e parada em Teoria e resumo A4. | Explain how reset changes the state. |
| 26 | Formulários e validação | Crie um formulário de chamado com label, título obrigatório e mensagem de erro. Trate submit e preserve o que foi digitado após rejeição. Vídeos com início e parada em Teoria e resumo A4. | Explain why a form was rejected. |
| 27 | Lista de chamados com DOM | Renderize um array sintético com createElement e textContent. Teste título com caracteres especiais e uma lista vazia. Vídeos com início e parada em Teoria e resumo A4. | Describe an empty list state. |
| 28 | Consumo de API com fetch | Use a API Express local do TicketAtlas. Mostre carregamento, sucesso e erro; verifique response.ok e observe a aba Network. Vídeos com início e parada em Teoria e resumo A4. | Describe a failed network request. |
| 29 | Formulário conectado à API | Envie um chamado, trate validação da API e atualize a lista. Explique por que validar no cliente e no servidor. Vídeos com início e parada em Teoria e resumo A4. | Trace a form submission to the API. |
| 30 | Transferência para React | Refaça sozinho uma pequena mudança na versão DOM. Desenhe entrada, estado e renderização e explique como isso prepara componentes e estado em React. Vídeos com início e parada em Teoria e resumo A4. | Explain what you can implement without following a tutorial. |

## Dias 31–36 · TicketAtlas com React após a ponte

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|
| 31 | Em React/TypeScript, mostre a lista vinda da API. | Revise destructuring em `js-10`. Confira no navegador os estados de carregamento e erro. Vídeos com início e parada em Teoria e resumo A4. | Present continuous: Describe what the UI shows while data is loading. |
| 32 | Conecte o formulário de abertura. | Revise spread/rest em `js-11`. Siga a resposta de entrada inválida até a tela. Vídeos com início e parada em Teoria e resumo A4. | Imperatives: Guide me through opening a ticket in your app. |
| 33 | Conecte a mudança de status. | Escreva um roteiro curto para outra pessoa demonstrar o fluxo. Vídeos com início e parada em Teoria e resumo A4. | Sequencing: Demo how to change a ticket status. |
| 34 | Depure um erro atravessando tela, API e banco. | Registre hipótese, observação e correção. Vídeos com início e parada em Teoria e resumo A4. | Cause and effect: Explain how you traced a bug across three layers. |
| 35 | Refaça uma mudança pequena de ponta a ponta com documentação. | Rode os testes e explique a decisão sem consultar a IA. Vídeos com início e parada em Teoria e resumo A4. | Clarification: Ask me two questions before changing a requirement. |
| 36 | Escolha um módulo para evoluir em NestJS. | Compare controller, validação e serviço com a versão Express. | Comparatives: Compare an Express route and a NestJS controller. |

## Dias 37–50 · Java em paralelo com TypeScript

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 37 | `java-01`: métodos, tipos e controle de fluxo. | Compare com a tipagem TypeScript e rode um teste JUnit. | Present simple: Explain a Java method and what it returns. |
| 38 | TicketAtlas: implemente o módulo escolhido em NestJS. | Preserve um caso de aceitação que já existia em Express. | Used to / now: Describe how the module changed after moving to NestJS. |
| 39 | `java-02`: classes, records, enums e interfaces. | Desenhe conta e movimentação do LedgerFlow. | Can / could: Explain how you could model an account in Java. |
| 40 | `sql-04`: pratique commit e rollback. | Explique o que deve acontecer se uma transferência falhar no meio. | If … fails: Describe what should happen when a transfer fails. |
| 41 | `java-03`: coleções e streams. | Compare uma operação com a mesma ideia estudada na `js-09`. | Similar to: Compare a Java stream operation with a JavaScript array method. |
| 42 | TicketAtlas: melhore um teste de integração. | Registre o que NestJS facilitou e onde ainda existe complexidade. Vídeos com início e parada em Teoria e resumo A4. | Should have: Explain what an integration test should cover. |
| 43 | LedgerFlow: implemente uma regra de conta em Java puro. | Escreva um teste de rejeição com JUnit. Vídeos com início e parada em Teoria e resumo A4. | Given / when / then: Describe a JUnit test aloud. |
| 44 | Spring Boot: exponha uma operação pequena do LedgerFlow. | Compare a rota com o que você escreveu em Express e NestJS. Vídeos com início e parada em Teoria e resumo A4. | Where / how: Walk me through a Spring endpoint. |
| 45 | Conecte uma consulta do LedgerFlow ao PostgreSQL. | Confira migration e ordenação do extrato. Vídeos com início e parada em Teoria e resumo A4. | From … to …: Trace a query from Spring to PostgreSQL. |
| 46 | Acrescente a primeira transferência. | Demonstre rollback em caso de falha. Vídeos com início e parada em Teoria e resumo A4. | Either … or: Explain the two valid outcomes of a transfer. |
| 47 | Em `sql-05`, observe duas operações concorrentes. | Use o cenário para planejar um teste de saldo no LedgerFlow. | At the same time: Explain what concurrent requests might do. |
| 48 | Rode o teste concorrente e investigue o resultado. | Registre a decisão e o limite da estratégia usada. Vídeos com início e parada em Teoria e resumo A4. | Evidence language: Tell me what your test proves and what remains unclear. |
| 49 | TicketAtlas: revise um fluxo React e uma resposta de erro da API. | Escolha um fluxo que faria sentido ter no celular. Vídeos com início e parada em Teoria e resumo A4. | Polite requests: Role-play a user reporting a confusing error. |
| 50 | Demonstre os dois projetos e escolha a próxima lacuna. | Faça uma mudança curta em cada linguagem e registre a ajuda necessária. Vídeos com início e parada em Teoria e resumo A4. | Present perfect: Summarize what you have built in each project. |

## Dias 51–65 · Complete JS, TS e SQL aplicando nos projetos

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 51 | `js-13`: classes e protótipos. | Compare uma regra simples com uma classe Java já estudada. Vídeos com início e parada em Teoria e resumo A4. | Definitions: Explain what a prototype is with a simple example. |
| 52 | `ts-04`: funções e generics. | Tipe o retorno de uma função de listagem e confira a inferência. Vídeos com início e parada em Teoria e resumo A4. | Any / each: Explain what a generic function can reuse. |
| 53 | `sql-06`: índices e EXPLAIN. | Compare dois planos para a consulta de chamados e registre o que mudou. | Before / after: Compare two database query plans. |
| 54 | `js-14`: comportamento de `this`. | Investigue o que acontece ao passar um método como callback. Vídeos com início e parada em Teoria e resumo A4. | Depends on: Explain why the value of this can change. |
| 55 | `ts-05`: tipos utilitários. | Modele os dados de atualização de um chamado e teste um campo indevido. | Pick / omit: Explain which fields belong in an update request. |
| 56 | `js-15`: iteráveis e generators. | Consuma uma sequência de itens e observe quando cada valor é calculado. | One at a time: Describe how a generator yields values. |
| 57 | `js-16`: expressões regulares. | Teste valores válidos e inválidos para um identificador de chamado. | Examples and exceptions: Describe valid and invalid ticket identifiers. |
| 58 | `ts-06`: classes abstratas e composição. | Compare duas formas de organizar uma dependência do TicketAtlas. Vídeos com início e parada em Teoria e resumo A4. | Instead of: Explain a trade-off between composition and inheritance. |
| 59 | `js-17` e `ts-07`: módulos, unknown, never e any. | Exporte uma função pequena e refine um dado de entrada antes de usá-lo. Vídeos com início e parada em Teoria e resumo A4. | Might / may: Explain what an unknown input might contain. |
| 60 | `js-24` e `ts-08`: JSON, strict e validação em execução. | Teste JSON malformado e JSON válido com campos incorretos. | Even if: Explain why valid JSON can still contain invalid data. |
| 61 | `sql-07`: complete seed e paginação. | Teste duas páginas da listagem com ordenação estável. | Order and position: Explain why stable ordering matters for pagination. |
| 62 | `js-25` e `js-26`: imutabilidade, legibilidade e coesão. | Refatore uma função e confirme que os testes existentes continuam verdes. Vídeos com início e parada em Teoria e resumo A4. | Refactoring verbs: Summarize a change that preserved behavior. |
| 63 | `sql-08`: segurança, N+1 e operação. | Verifique quantas consultas uma listagem do LedgerFlow dispara. | How often: Explain how you noticed too many database queries. |
| 64 | `js-27`: Big O. | Compare a busca em array com a busca em mapa e explique o custo de preparar o mapa. | Scales with: Compare the cost of looking up items in two structures. |
| 65 | Revise as unidades pendentes dos três blocos. | Faça uma mudança no TicketAtlas que passe por TypeScript, JavaScript em execução e SQL. Registre o teste e o que fez com autonomia. Vídeos com início e parada em Teoria e resumo A4. | Past vs. present: Compare what you could do at the start and now. |

Se algum dia tiver duas unidades, use uma segunda sessão para terminar.
Ao revisar a cobertura, conte a prática e a evidência registrada de cada
unidade. Se ficou apenas na leitura ou em uma tentativa parcial, volte a ela
antes de considerar aquele assunto coberto.

## Dias 66–75 · Prática de Node e revisão do TicketAtlas

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 66 | `node-03`: arquivos e caminhos | Leia um conjunto pequeno de chamados a partir de um arquivo e trate a ausência do arquivo. Um caso feliz e um erro reproduzível. Vídeos com início e parada em Teoria e resumo A4. | Error vocabulary: Explain how you handle a missing file. |
| 67 | `node-04`: buffers, streams e backpressure | Compare ler tudo em memória com processar registros aos poucos. Explique o que acontece se o leitor for mais rápido que o destino. Vídeos com início e parada em Teoria e resumo A4. | Too fast / too slow: Describe what happens when a stream consumer falls behind. |
| 68 | `node-05`: eventos e timers | Observe a ordem de dois eventos e limpe um listener após o uso. Previsão escrita e execução comparadas. Vídeos com início e parada em Teoria e resumo A4. | Before / after: Explain when a listener runs and when it is removed. |
| 69 | `node-07`: processos, logs e encerramento | Revise como a API fecha conexões ao encerrar. Demonstre uma saída limpa com log legível. Vídeos com início e parada em Teoria e resumo A4. | Must finish: Describe graceful shutdown for your API. |
| 70 | TicketAtlas: filtro e paginação | Aplique a consulta de paginação ao endpoint e depois à tela React. Compare duas páginas com ordenação estável. Vídeos com início e parada em Teoria e resumo A4. | User instructions: Show me how to filter and page through tickets. |
| 71 | Java: exceções e validação de domínio | Escolha uma operação inválida do LedgerFlow e escreva o teste antes da correção. A falha preserva o estado da conta. | Should reject: Explain how a domain rule protects an account. |
| 72 | TicketAtlas: formulário e acessibilidade | Percorra criação de chamado só com teclado e confira mensagens de erro. Um erro corrigido e reprodução anotada. Vídeos com início e parada em Teoria e resumo A4. | Polite feedback: Describe an accessibility issue and suggest a fix. |
| 73 | Revisão de JavaScript assíncrono | Revisite `js-21` e `js-23` com promises e timers. Explique um resultado inesperado. Uma previsão conferida e uma rejeição tratada. Vídeos com início e parada em Teoria e resumo A4. | Prediction: Explain which async result you expected first. |
| 74 | Java: generics e coleções | Escolha uma estrutura para agrupar movimentações por conta e compare com um Map em TS. Explique a escolha e cubra coleção vazia. | Grouping: Explain how you group transactions by account. |
| 75 | Revisão de autonomia | Reescreva uma função do TicketAtlas sem olhar a implementação anterior. Rode um teste e registre a ajuda usada. Vídeos com início e parada em Teoria e resumo A4. | Reflection: Describe what you rewrote and where you needed help. |

## Dias 76–85 · Segurança e qualidade nas duas APIs

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 76 | TicketAtlas: identidade e acesso | Desenhe os casos de autor, responsável e usuário sem acesso. Uma tabela de permissões por ação. Vídeos com início e parada em Teoria e resumo A4. | Permission language: Explain who can open, assign and update a ticket. |
| 77 | TicketAtlas: autenticação em NestJS | Proteja uma rota e use o cliente HTTP para verificar a resposta sem credencial. Teste de autenticação com sucesso e falha. Vídeos com início e parada em Teoria e resumo A4. | Without / with: Compare authenticated and unauthenticated requests. |
| 78 | LedgerFlow: Spring Security | Proteja a consulta de extrato e compare o fluxo com um guard do NestJS. Teste para titular e outra conta. Vídeos com início e parada em Teoria e resumo A4. | Only if: Explain when a customer can see an account statement. |
| 79 | SQL: autorização e dados de teste | Verifique quais dados cada operação precisa acessar e monte registros sintéticos. Demonstre que um usuário só consulta recursos permitidos. Vídeos com início e parada em Teoria e resumo A4. | Minimal access: Describe which data each role needs. |
| 80 | TicketAtlas: respostas de erro | Padronize uma resposta de validação e conecte a mensagem ao formulário. Teste de API e demonstração na tela. Vídeos com início e parada em Teoria e resumo A4. | Plain-language errors: Rewrite an API error as a message to a user. |
| 81 | LedgerFlow: persistência com JPA | Revise entidades, relacionamentos e o limite de uma transação. Explique uma consulta gerada e verifique seu resultado. Vídeos com início e parada em Teoria e resumo A4. | Process explanation: Describe when a database transaction starts and ends. |
| 82 | LedgerFlow: integração com PostgreSQL | Valide o schema e rode um caso de transferência em banco de teste. Resultado que pode ser reproduzido em ambiente limpo. Vídeos com início e parada em Teoria e resumo A4. | Reproduction steps: Tell another developer how to run a database test. |
| 83 | TicketAtlas: contrato da API | Documente uma rota, incluindo entrada, resposta e erro. Um teste que falha quando o contrato muda. | Contract language: Explain which API change would break a client. |
| 84 | React: sessão e navegação | Trate a expiração da sessão na tela de chamados. Demonstre o retorno ao login sem perder a explicação do erro. | When a session expires: Role-play helping a user sign in again. |
| 85 | Revisão cruzada | Compare validação, DI e autorização em Express, NestJS e Spring. Explique as diferenças usando código seu. Vídeos com início e parada em Teoria e resumo A4. | Compare and justify: Explain how validation differs across your two stacks. |

## Dias 86–95 · Consistência, automação e RAG

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 86 | LedgerFlow: idempotência | Defina o comportamento para requisição repetida e mesma chave com dados diferentes. Casos de teste para repetição e conflito. | Repeated requests: Explain idempotency to a teammate using an example. |
| 87 | TicketAtlas: automação de chamados atrasados | Use SQL para selecionar chamados abertos além do prazo e gere um resumo em TypeScript. Teste o limite de 48 horas. | Time expressions: Explain when a ticket becomes overdue. |
| 88 | TicketAtlas: reexecução do job | Simule falha e nova tentativa. Verifique que o mesmo chamado não gera dois avisos na mesma execução lógica. | Retry language: Explain what the job should do after a failure. |
| 89 | LedgerFlow: reconciliação | Compare o efeito de uma transferência nos dois lados e no extrato. Demonstre que débito e crédito conciliam. | Both / neither: Describe how you reconcile both sides of a transfer. |
| 90 | SQL: planos e índices em contexto | Meça uma consulta de extrato antes e depois de uma mudança. Plano, volume de dados e observação registrados. | Measurement language: Describe a performance observation with numbers. |
| 91 | TicketAtlas: Docker Compose | Suba aplicação e PostgreSQL com dados de demonstração. Outra pessoa consegue iniciar pelo README. | Setup instructions: Guide me through starting TicketAtlas locally. |
| 92 | LedgerFlow: Docker Compose | Suba API, banco e migrations em ambiente limpo. Smoke test da consulta de extrato. | Verification language: Explain how to check that LedgerFlow is running. |
| 93 | TicketAtlas: recuperação de guias para RAG | Use alguns guias sintéticos e compare quais trechos aparecem para perguntas conhecidas. Comece pela busca textual no PostgreSQL. | Source vocabulary: Explain how your search selects relevant guides. |
| 94 | TicketAtlas: resposta com fontes em TypeScript | Passe os trechos ao modelo, valide a saída e confira se as fontes citadas vieram da busca. Use um provedor simulado nos testes. | Attribution: Answer a question and say which guide supports the answer. |
| 95 | TicketAtlas: avalie respostas e falhas do RAG | Teste uma pergunta respondida pelos guias, outra sem cobertura e um timeout. Registre as fontes e avalie se embeddings ajudariam. | Uncertainty: Say that a guide lacks the answer and explain what you checked. |

## Dias 96–105 · Operação e qualidade do fluxo web

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 96 | TicketAtlas: logs estruturados | Acompanhe uma requisição entre tela e backend por um identificador. Encontre o log de um erro de validação. | Timeline: Walk me through one request using its logs. |
| 97 | LedgerFlow: health e métricas | Observe latência e taxa de erros antes de induzir uma falha local. Evidência de como você percebeu a degradação. | Symptoms and causes: Give a short update about service degradation. |
| 98 | React web: detalhe do chamado | Conecte a lista à página de detalhe. Demonstre o fluxo com um chamado válido. Vídeos com início e parada em Teoria e resumo A4. | User story: Explain what someone needs from the ticket detail page. |
| 99 | React web: estados de tela | Verifique carregamento, lista vazia e resposta de erro usando a API. Vídeos com início e parada em Teoria e resumo A4. | Contrast states: Describe loading, empty and error states in the browser. |
| 100 | Java: transferência concorrente | Repita a corrida com entradas diferentes e revise o resultado do banco. Explique qual invariante o teste protege. | Invariant language: Explain what must remain true under concurrent transfers. |
| 101 | React web: acesso e rota inválida | Teste a navegação para um chamado inexistente e para um chamado sem permissão. Vídeos com início e parada em Teoria e resumo A4. | Permission scenario: Role-play a user who cannot access a ticket. |
| 102 | TypeScript: contrato web e móvel | Confira quais tipos e casos de teste podem ser usados pelas duas interfaces. Uma mudança de contrato identificada por teste. Vídeos com início e parada em Teoria e resumo A4. | Concise status update: Report a release check and one remaining risk. |
| 103 | React web: recuperação de falha | Simule indisponibilidade da API e ofereça nova tentativa sem duplicar a ação. Vídeos com início e parada em Teoria e resumo A4. | Integration vocabulary: Explain how a ticket could become a Salesforce Case. |
| 104 | Entrega em ambiente de teste | Rode build e testes em CI, faça um smoke test do fluxo React e registre a URL ou os comandos de reprodução. Vídeos com início e parada em Teoria e resumo A4. | Demo language: Narrate a successful run and a simulated failure. |
| 105 | Revisão de operação | Investigue um cenário de erro com logs e testes. Linha do tempo curta, hipótese e próximo passo. | Incident recap: Give a short timeline and name the next action. |

## Dias 106–114 · Autonomia e portfólio

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 106 | Auditoria de cobertura | Confira as 27 unidades JS, 8 TS, 8 SQL e 7 Node e retome o primeiro assunto sem evidência. Lista do que ainda precisa de prática. | Self-assessment: Tell me which skill you need to practice and why. |
| 107 | TicketAtlas: requisito novo | Implemente um filtro ou uma regra de acesso sem consultar uma solução anterior. Mudança, teste e explicação do erro encontrado. | Clarify scope: Ask me questions about a new TicketAtlas feature. |
| 108 | LedgerFlow: requisito novo | Implemente uma regra de transferência e verifique rejeição e persistência. Teste reproduzível e decisão registrada. | Defend a decision: Explain a transfer rule and a rejected alternative. |
| 109 | SQL: desafio de debugging | Investigue consulta lenta, resultado duplicado ou página inconsistente. Mostre a reprodução e compare a correção. | Debugging narrative: Describe a SQL issue, your hypothesis and the fix. |
| 110 | TicketAtlas: revisão do fluxo web | Demonstre abertura de chamado, falha e recuperação no React. Registre evidência para o portfólio. | User support: Explain how to recover from a network error on the web. |
| 111 | Revisão de código | Revise um diff de cada projeto pensando em legibilidade, dados e falhas. Dois achados com reprodução ou evidência. | Code review: Give specific, polite feedback on a small change. |
| 112 | Documentação do TicketAtlas | Escreva instruções de execução e registre o contrato de um fluxo completo. Uma pessoa consegue reproduzir o fluxo pelo README. | Portfolio pitch: Present TicketAtlas to a recruiter in one minute. |
| 113 | Documentação do LedgerFlow | Descreva invariantes, modelo e teste de concorrência. README com diagrama e evidência de consistência. | Technical pitch: Present LedgerFlow and its concurrency test in one minute. |
| 114 | Entrevista prática | Explique uma decisão em TypeScript e outra em Java e depure um caso curto. Registre o que conseguiu explicar sem ajuda. | Interview practice: Answer follow-ups on both projects and summarize your progress. |

## Dias 115–124 · Revisão dos dois projetos

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 115 | TS e unions | Modele transições e teste um estado inválido. | Explain valid ticket states. |
| 116 | Java e coleções | Agrupe movimentações por conta. | Explain your choice of collection. |
| 117 | PostgreSQL e joins | Liste chamados com e sem responsável. | Compare inner and left joins. |
| 118 | React e formulários | Reproduza um erro no campo de título. | Explain controlled inputs. |
| 119 | NestJS e DI | Troque o repositório por um substituto no teste. Vídeos com início e parada em Teoria e resumo A4. | Explain dependency injection. |
| 120 | Spring e DI | Trace controller, serviço e repositório. | Compare dependency injection across stacks. |
| 121 | REST e erros | Teste os status de sucesso e entrada inválida. | Justify one HTTP status. |
| 122 | Migrations | Adicione uma coluna preservando os dados. | Explain how you preserved existing data. |
| 123 | Autonomia em TS | Mude uma regra do TicketAtlas e rode um teste. | Describe a change you made independently. |
| 124 | Autonomia em Java | Mude uma regra de conta e teste a rejeição. | Explain which rule the test protects. |

## Dias 125–139 · Jenkins, Docker e operação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 125 | CI e CD | Desenhe commit, testes, imagem e entrega. | Distinguish integration from delivery. |
| 126 | Jenkins local | Inicie o ambiente e rode um job simples. | Describe your local setup. |
| 127 | Jenkinsfile declarativo | Escreva checkout e uma etapa de checagem. | Explain pipeline stages. |
| 128 | Jenkins e Maven | Execute os testes do LedgerFlow no pipeline. | Walk through the Maven stage. |
| 129 | Falha no pipeline | Quebre um teste local e confirme o bloqueio. | Explain why the next stage stopped. |
| 130 | Relatórios JUnit | Localize um teste que falhou pelo relatório. | Describe how you found a failure. |
| 131 | Imagem Docker | Identifique a imagem pelo commit validado. Vídeos com início e parada em Teoria e resumo A4. | Explain how to identify an image. |
| 132 | Credenciais | Identifique quais etapas precisam de credenciais e revise os logs. | Describe how credentials are handled. |
| 133 | Homologação local | Suba a imagem validada e rode um smoke test. Vídeos com início e parada em Teoria e resumo A4. | Describe your smoke test. |
| 134 | Rollback | Volte à imagem anterior e confira a saúde. | Walk through your rollback. |
| 135 | Redis: caso de uso | Escolha uma consulta e meça a linha de base. | Explain when a cache helps. |
| 136 | Redis: TTL | Confira a leitura antes e depois da expiração. | Describe cache expiration. |
| 137 | Redis: invalidação | Atualize o dado na origem e teste o cache. | Explain how stale data appears. |
| 138 | Telemetria | Correlacione uma requisição com o log e a latência. | Summarize a latency observation. |
| 139 | Revisão de entrega | Demonstre pipeline, falha e recuperação. | Give a release update. |

## Dias 140–154 · Automação e RAG em TypeScript e Java

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 140 | IA em TS: contrato | Defina o formato do resumo e exemplos inválidos. Vídeos com início e parada em Teoria e resumo A4. | Explain structured output. |
| 141 | Job Node | Selecione chamados atrasados e teste o limite. | Explain the overdue rule. |
| 142 | Job Node com IA | Valide o resumo gerado com dados sintéticos. Vídeos com início e parada em Teoria e resumo A4. | Describe how you validate a summary. |
| 143 | Job Node: falhas | Simule timeout e reexecução sem aviso duplicado. | Explain what happens after a timeout. |
| 144 | RAG em TS: avaliação | Separe perguntas com fonte conhecida e sem cobertura. | Describe your evaluation set. |
| 145 | RAG em TS: busca textual | Compare os trechos encontrados com a fonte esperada. | Explain why a source is relevant. |
| 146 | RAG em TS: embeddings | Compare busca vetorial e textual numa mesma pergunta. | Compare keyword and vector search. |
| 147 | RAG em TS: citações | Teste fonte correta, citação inválida e ausência de evidência. | Explain when to abstain. |
| 148 | Spring AI: cliente | Valide a saída estruturada de uma chamada pequena. | Describe how you validate model output. |
| 149 | Spring AI: teste | Simule resposta inválida e timeout. | Explain why you use a fake provider. |
| 150 | Spring AI: ingestão | Carregue os mesmos guias e preserve os metadados. | Explain how you track sources. |
| 151 | Spring AI: pgvector | Recupere trechos com embeddings para uma pergunta. | Walk through retrieval in Java. |
| 152 | Comparação de RAG | Compare fontes, abstenção e latência nas duas stacks. | Compare one result from each stack. |
| 153 | Job Spring: reconciliação | Calcule totais sintéticos e teste um desvio. | Explain how you reconcile totals. |
| 154 | Job Spring com IA | Redija um resumo a partir dos totais e teste fallback. | Describe what happens when the model fails. |

## Dias 155–169 · Integração corporativa opcional

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 155 | Escopo da integração | Escolha MuleSoft/Salesforce ou um CRM simulado com os mesmos critérios. | Explain which integration you chose. |
| 156 | Salesforce: Case e campos | Configure ou modele os campos e o acesso de um Case. | Describe what a Case represents. |
| 157 | Apex opcional: SOQL | Consulte Cases de teste. No caminho simulado, teste um filtro equivalente. | Compare SOQL with a familiar query. |
| 158 | Apex opcional: DML | Pratique uma gravação e um teste isolado ou valide a gravação no simulador. | Explain how you test record updates. |
| 159 | Anypoint Studio | Abra um fluxo HTTP mínimo ou execute o adaptador local. | Describe what the integration accepts. |
| 160 | API-led: fronteiras | Desenhe TicketAtlas, integração e CRM e indique quem controla cada contrato. | Explain who owns each contract. |
| 161 | DataWeave | Mapeie os dados de um chamado para o Case ou teste o mapeamento local. | Describe one transformation. |
| 162 | Conector Salesforce | Envie um payload de teste e registre o ID externo. | Walk through a successful sync. |
| 163 | Tratamento de erros | Separe entrada inválida de indisponibilidade e teste a recuperação. | Explain which failure should be retried. |
| 164 | React: estado da sincronização | Mostre pendente, sincronizado e erro. | Describe the sync states. |
| 165 | Identidade externa | Reenvie o mesmo chamado e confirme um único Case. | Explain how you prevent duplicates. |
| 166 | Reconciliação | Recupere um chamado pendente depois de uma falha simulada. | Narrate a failed sync and recovery. |
| 167 | Teste de contrato | Verifique o contrato com um substituto local. | Explain what the contract test proves. |
| 168 | Apex opcional: triggers | Explore um trigger isolado ou teste uma regra de atualização no simulador. | Explain when a trigger would be useful. |
| 169 | Demo da integração | Grave a criação, a falha e a recuperação usando dados sintéticos. | Present the integration in one minute. |

## Dias 170–179 · Arquitetura, qualidade e recuperação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 170 | Fronteiras | Desenhe os sistemas e dependências externas. | Explain the boundaries in your diagram. |
| 171 | ADR | Registre uma decisão com alternativa e custo. | Defend one trade-off. |
| 172 | Autorização | Adicione um teste de acesso negado. | Explain how you verify authorization. |
| 173 | Concorrência | Repita uma corrida e inspecione o estado persistido. | Explain what can go wrong under concurrency. |
| 174 | Acessibilidade web | Use teclado no formulário e corrija um problema. | Describe the accessibility fix. |
| 175 | Revisão de CI | Compare o pipeline com um teste quebrado e corrigido. | Compare the two build results. |
| 176 | Avaliação de IA | Compare respostas com e sem recuperação e anote uma falha. | Explain one evaluation limitation. |
| 177 | Reexecução de jobs | Rode um job duas vezes e confira efeitos e logs. | Explain why retries are safe. |
| 178 | Carga local | Meça latência com um volume pequeno e registre o cenário. | Report a measurement with context. |
| 179 | Recuperação | Restaure dados sintéticos e valide a consulta. | Walk through a recovery check. |

## Dias 180–194 · Portfólio e autonomia

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 180 | README TicketAtlas | Revise contrato, diagrama e comandos em inglês. | Pitch TicketAtlas to a recruiter. |
| 181 | README LedgerFlow | Documente invariantes, concorrência e Jenkins. | Pitch LedgerFlow to a backend engineer. |
| 182 | README integração | Descreva o que foi testado no simulador e no ambiente de prática. | Describe what the integration demo proves. |
| 183 | LinkedIn | Esboce um post sobre falha e recuperação. | Deliver a short project update. |
| 184 | Entrevista JS/TS | Resolva uma mudança de tipos e explique a execução. | Explain your TypeScript solution. |
| 185 | Entrevista Java | Depure uma operação de persistência. | Answer a follow-up about transactions. |
| 186 | Entrevista SQL | Escreva um join e explique o plano. | Justify your join choice. |
| 187 | System design | Desenhe uma evolução e defenda um limite de serviço. | Describe how you would handle higher load. |
| 188 | Autonomia TicketAtlas | Implemente uma mudança do requisito ao teste. | Summarize what you did independently. |
| 189 | Autonomia LedgerFlow | Mude uma regra e demonstre consistência. | Explain how you proved the rule works. |
| 190 | Revisão de PR | Encontre um problema reproduzível em cada projeto. | Give specific code review feedback. |
| 191 | Demonstração técnica | Mostre um fluxo web e uma transferência em cinco minutos. | Give a five-minute technical demo. |
| 192 | Retrospectiva | Liste três evidências e duas lacunas da matriz. | Explain which skills you need to deepen. |
| 193 | Repetição sem ajuda | Refaça uma mudança curta que antes exigiu dica. | Compare your first and second attempts. |
| 194 | Próximo ciclo | Escolha duas competências e um marco para comprovar cada uma. | Summarize your next priorities. |

## Dias 195–201 · Arquitetura modular

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 195 | Requisitos incompletos | Defina uma hipótese no projeto da semana e registre um critério verificável. Vídeos com início e parada em Teoria e resumo A4. | Explain one design decision from today and answer a follow-up. |
| 196 | Mapa de módulos | Prepare um caso pequeno com dados sintéticos e registre o resultado. Vídeos com início e parada em Teoria e resumo A4. | Explain one implementation choice from today and answer a follow-up. |
| 197 | OpenAPI | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 198 | Ownership | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 199 | Limite transacional | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 200 | Revisão das APIs | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 201 | ADR de modularidade | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 202–208 · Sessões e senhas

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 202 | Hash com biblioteca | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 203 | Cookies seguros | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 204 | Login e logout | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 205 | Revogação de sessão | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 206 | Auditoria de identidade | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 207 | Teste de sessão | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 208 | Defesa do modelo | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 209–215 · Tokens e autorização

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 209 | Access e refresh tokens | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 210 | Rotação e revogação | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 211 | RBAC | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 212 | ABAC | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 213 | Ownership de chamados | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 214 | Isolamento entre tenants | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 215 | Comparação sessão e token | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 216–222 · Better Auth

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 216 | Compatibilidade NestJS | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 217 | Sessões | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 218 | Login social em sandbox | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 219 | Gerenciamento de contas | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 220 | Guards e políticas | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 221 | Teste comparativo | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 222 | ADR de autenticação | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 223–229 · Spring Security local

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 223 | Hash e usuário local | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 224 | Filter chain | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 225 | Permissões de conta | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 226 | Isolamento de tenant | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 227 | Auditoria | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 228 | Teste integrado com PostgreSQL | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 229 | Defesa da política | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 230–236 · Keycloak e OIDC

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 230 | Realm e clientes | Defina uma hipótese no projeto da semana e registre um critério verificável. Vídeos com início e parada em Teoria e resumo A4. | Explain one design decision from today and answer a follow-up. |
| 231 | SSO local | Prepare um caso pequeno com dados sintéticos e registre o resultado. Vídeos com início e parada em Teoria e resumo A4. | Explain one implementation choice from today and answer a follow-up. |
| 232 | Resource Server e JWKS | Compare o resultado com o contrato e guarde a evidência. Vídeos com início e parada em Teoria e resumo A4. | Explain one comparison from today and answer a follow-up. |
| 233 | Issuer e audience | Verifique uma falha ou condição de fronteira em ambiente local. Vídeos com início e parada em Teoria e resumo A4. | Explain one failure from today and answer a follow-up. |
| 234 | Roles e scopes | Revise os testes e anote uma limitação. Vídeos com início e parada em Teoria e resumo A4. | Explain one test from today and answer a follow-up. |
| 235 | Teste de audiência incorreta | Demonstre o fluxo e registre teste, trace ou ADR. Vídeos com início e parada em Teoria e resumo A4. | Explain one integration result from today and answer a follow-up. |
| 236 | Comparação Auth0 e Entra ID | Explique a decisão sem IA e selecione uma lacuna. Vídeos com início e parada em Teoria e resumo A4. | Explain one lesson from today and answer a follow-up. |

## Dias 237–243 · Identidade distribuída

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 237 | Client Credentials | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 238 | Identidade de máquina | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 239 | Usuário versus serviço | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 240 | Delegação e audiência | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 241 | Token exchange conceitual | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 242 | Teste por serviço | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 243 | Defesa da confiança | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 244–250 · Microsserviços

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 244 | Critério de extração | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 245 | Contrato Spring e NestJS | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 246 | Propriedade de dados | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 247 | Compose e Keycloak | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 248 | REST versionado | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 249 | Fluxo integrado local | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 250 | ADR versus monólito | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 251–257 · REST e gRPC

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 251 | Contrato HTTP | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 252 | Protocol Buffers | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 253 | Compatibilidade de schema | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 254 | Deadline e cancelamento | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 255 | Comparação de erros | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 256 | Protótipo gRPC | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 257 | Justificativa da escolha | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 258–264 · Resiliência

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 258 | Timeout | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 259 | Retries limitados | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 260 | Circuit breaker | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 261 | Logs correlacionados | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 262 | Propagação de contexto | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 263 | Falha parcial local | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 264 | Relato do incidente | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 265–271 · Mensageria

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 265 | Kafka e ordenação | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 266 | RabbitMQ e confirmação | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 267 | Escolha de broker | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 268 | Outbox | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 269 | Inbox e deduplicação | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 270 | Teste de evento duplicado | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 271 | Consistência eventual | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 272–278 · Observabilidade distribuída

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 272 | Contrato de evento | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 273 | Teste com broker | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 274 | Logs estruturados | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 275 | Métricas de falha | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 276 | Trace OpenTelemetry | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 277 | Falha atravessando os serviços | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 278 | Avaliação de trimestre | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 279–285 · Entrega contínua

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 279 | Compose reproduzível | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 280 | GitHub Actions | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 281 | Relatórios de testes | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 282 | Identidade de deploy | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 283 | Imagem por commit | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 284 | Deploy de sandbox e smoke | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 285 | Revisão de custo | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 286–292 · Operação GCP

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 286 | Cloud Run | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 287 | PostgreSQL e migrations | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 288 | Métricas e traces | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 289 | Alerta | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 290 | Backup | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 291 | Rollback e restauração | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 292 | Postmortem | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 293–299 · Python aplicado

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 293 | Ambiente virtual | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 294 | Leitura de CSV | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 295 | Transformação de dados | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 296 | HTTP e timeout | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 297 | Teste com fixtures | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 298 | Processamento de guias | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 299 | Comparação com Node | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 300–306 · Integração direta com LLM

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 300 | Contrato de resumo | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 301 | API sem framework | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 302 | Saída estruturada | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 303 | Validação e fallback | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 304 | Streaming e cancelamento | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 305 | Teste com provedor simulado | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 306 | Revisão de custo | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 307–313 · RAG com acesso

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 307 | Documentos com escopos | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 308 | Filtro de acesso | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 309 | Citações verificáveis | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 310 | Abstenção | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 311 | Perguntas de regressão | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 312 | Teste entre tenants | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 313 | Comparação TS e Java | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 314–320 · Evals e LLMOps

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 314 | Dataset de referência | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 315 | Relevância e fonte | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 316 | Respostas sem evidência | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 317 | Custo e latência | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 318 | Versão de prompt e modelo | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 319 | Regressão de versão | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 320 | Limitações | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 321–327 · Ferramentas e MCP

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 321 | Contrato de leitura | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 322 | Validação de argumentos | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 323 | Permissão no servidor | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 324 | MCP local | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 325 | Erro e contexto | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 326 | Teste de escopo | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 327 | Limite de confiança | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 328–334 · Agente controlado

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 328 | Workflow de triagem | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 329 | Orçamento de etapas | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 330 | Aprovação humana | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 331 | Política de ferramentas | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 332 | Auditoria | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 333 | Interrupção em sandbox | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 334 | Alternativa determinística | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 335–341 · Segurança de IA

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 335 | Origem e confiança | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 336 | Instruções de documentos como dados | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 337 | Escopo de ferramentas | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 338 | Separação entre tenants | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 339 | Fixtures defensivas | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 340 | Revisão de política | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 341 | Riscos | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 342–348 · Engenharia assistida por IA

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 342 | Especificação verificável | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 343 | Divisão em tarefas | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 344 | Teste independente | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 345 | Review de PR | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 346 | Debug de regressão | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 347 | Revisão defensiva de vulnerabilidades | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 348 | Defesa sem IA | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 349–355 · Incidente e recuperação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 349 | Sintomas e impacto | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 350 | Métricas | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 351 | Trace até o banco | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 352 | Recuperação do broker | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 353 | Restore sintético | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 354 | Ensaio de incidente | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 355 | Postmortem | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 356–362 · Qualidade ponta a ponta

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 356 | Contrato HTTP | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 357 | Autorização por recurso | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 358 | E2E React | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 359 | Transação concorrente | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 360 | Smoke test | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 361 | Regressão de RAG | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 362 | Organização de evidências | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 363–369 · Portfólio

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 363 | README TicketAtlas | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 364 | ADR LedgerFlow | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 365 | Demo de recuperação | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 366 | Entrevista SQL | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 367 | System design | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 368 | Demonstração dos projetos | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 369 | Feedback em inglês | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 370–376 · Avaliação anual

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 370 | Variação TypeScript | Defina uma hipótese no projeto da semana e registre um critério verificável. | Explain one design decision from today and answer a follow-up. |
| 371 | Variação Java | Prepare um caso pequeno com dados sintéticos e registre o resultado. | Explain one implementation choice from today and answer a follow-up. |
| 372 | Debug sem IA | Compare o resultado com o contrato e guarde a evidência. | Explain one comparison from today and answer a follow-up. |
| 373 | Review de PR | Verifique uma falha ou condição de fronteira em ambiente local. | Explain one failure from today and answer a follow-up. |
| 374 | Trade-offs | Revise os testes e anote uma limitação. | Explain one test from today and answer a follow-up. |
| 375 | Demo integrada | Demonstre o fluxo e registre teste, trace ou ADR. | Explain one integration result from today and answer a follow-up. |
| 376 | Retrospectiva | Explique a decisão sem IA e selecione uma lacuna. | Explain one lesson from today and answer a follow-up. |

## Dias 377–379 · Próximo ciclo

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 377 | Autonomia | Repita a evidência mais fraca com outro requisito. | Explain what you can now do independently. |
| 378 | Transferência | Defenda um desenho de evolução para um dos projetos. | Present one trade-off and one open question. |
| 379 | Fechamento | Escolha um objetivo verificável do ciclo avançado. | Summarize your progress and next goal. |
