# Roteiro de 540 dias de estudo (legado)

> **Legado.** Desde a [ADR 0007](../adr/0007-ai-engineer-ts-python.md) o eixo é a trilha (`trilha.json`): trilhas paralelas que se encaixam em checkpoints e estações. Este roteiro fica como referência histórica.

Núcleo: **498 sessões / 1067 h técnicas**. Aprofundamento: **42 sessões / 90 h**. Total: **1157 h técnicas**, mais **180 h de inglês**.

Dias são posições de estudo, não datas. São seis sessões de 2 h e uma de 3 h por ciclo de sete dias. Se precisar dividir a sessão, retome a mesma atividade; não comprima conteúdos.

Fonte: [matriz completa](formation-map.md), [inventário auditado](module-audit.md) e formation-plan.json. Aula curta → missões → projeto guiado → variação própria → revisão. Use 10 min de revisão, 20 min de teoria e o restante em prática/testes, reservando os últimos 10 min para A4. Inglês por voz: 2 min de preparação, 15 min de conversa e 3 min de correção, à parte.

O painel mostra tópicos, entrega, evidência, classificador, unidades e disponibilidade. Brief planejado não significa aula pronta. Consulte [teoria e classificador](theory-notebook.md). Prepare exercícios somente para a unidade atual e até duas seguintes; não altere exercícios concluídos.

Atividades antigas preservam identidade e marcações por migração explícita; a [versão de 379 dias](archive/study-sessions-379.md) é histórica. Go, .NET, Next.js e demais escolhas têm roteiros próprios ao final. MuleSoft/Salesforce admite simulador ou revisão de pendências. Algoritmos usa o [ciclo paralelo](algorithm-practice.md), substituindo parte da prática quando necessário.

## Dias 1–7 · Linux desde o início

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 1 | WSL e caminhos | Localize o repositório no Linux e compare caminho absoluto e relativo. | Explain the topic "WSL e caminhos" with an example and one failure. |
| 2 | Arquivos e busca | Crie uma pasta de laboratório e encontre arquivos por nome e conteúdo. | Explain the topic "Arquivos e busca" with an example and one failure. |
| 3 | Entrada e saída | Separe stdout e stderr de um script e confira seu exit code. | Explain the topic "Entrada e saída" with an example and one failure. |
| 4 | Pipes | Filtre log sintético e salve apenas os erros por redirecionamento. | Explain the topic "Pipes" with an example and one failure. |
| 5 | PATH e ambiente | Execute um script com variável de configuração e trate variável ausente. | Explain the topic "PATH e ambiente" with an example and one failure. |
| 6 | Permissões | Compare leitura escrita e execução em um arquivo de laboratório. | Explain the topic "Permissões" with an example and one failure. |
| 7 | Variação Linux | Analise outro log sem consultar o pipeline anterior e explique cada comando. | Explain the topic "Variação Linux" with an example and one failure. |
## Dias 8–14 · Git e investigação de erros

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 8 | Diff e staging | Faça duas mudanças independentes e selecione o conteúdo de cada commit. | Explain the topic "Diff e staging" with an example and one failure. |
| 9 | Branches | Compare o histórico de duas branches de laboratório. | Explain the topic "Branches" with an example and one failure. |
| 10 | Conflito | Produza conflito em arquivo descartável e preserve os requisitos ao resolver. | Explain the topic "Conflito" with an example and one failure. |
| 11 | Revert | Desfaça um commit de laboratório e confira histórico e comportamento. | Explain the topic "Revert" with an example and one failure. |
| 12 | Debugger | Reproduza um bug pequeno e inspecione a variável responsável em breakpoint. | Explain the topic "Debugger" with an example and one failure. |
| 13 | PR | Descreva problema mudança e validação de uma alteração curta. | Explain the topic "PR" with an example and one failure. |
| 14 | Variação Git | Corrija outro bug com teste e explique o diff sem IA. | Explain the topic "Variação Git" with an example and one failure. |
## Dias 15–23 · Fundamentos em rotação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 15 | Em js-09, tente uma missão de seleção com filter ou find. | Desenhe os dados de um chamado. Rode o teste da missão e explique quando usaria cada método. Vídeos com início e parada em Teoria e resumo A4. Diagnóstico/revisão em js-01: escolha uma missão, explique o resultado e retome a unidade em sessões adicionais se necessário. | Present simple: Introduce yourself and explain what filter does. |
| 16 | Em sql-01, pratique tabela, chave e constraint. | Volte à js-09 e tente transformar uma lista de chamados. Explique qual regra fica no banco. | There is / there are: Describe the fields in a support ticket. |
| 17 | Em ts-01, pratique inferência e parâmetros tipados. | Rode uma missão da js-09. Explique uma diferença entre erro de tipo e erro em execução. Vídeos com início e parada em Teoria e resumo A4. | I use … to …: Explain why you add a type annotation. |
| 18 | Em sql-02, consulte registros com filtro e ordenação. | Em js-09, pratique agregação e compare o resultado de uma consulta com o de uma lista em memória. Vídeos com início e parada em Teoria e resumo A4. | Comparatives: Compare a SQL query with filtering an array. |
| 19 | Em ts-02, modele chamados e status possíveis. | Rode a suíte da js-09 e retome uma missão que precisou de dica. Vídeos com início e parada em Teoria e resumo A4. | Past simple: Tell me how you solved a JavaScript exercise. |
| 20 | Em js-12, leia e trate erros. | Esboce o contrato de criação de chamado, incluindo resposta para entrada inválida. Diagnóstico/revisão em js-02: escolha uma missão, explique o resultado e retome a unidade em sessões adicionais se necessário. | If …, then …: Explain what happens when the request is invalid. |
| 21 | Em js-18 e js-19, acompanhe callback e Promise. | Em node-01, preveja a ordem de mensagens e confira executando. Vídeos com início e parada em Teoria e resumo A4. Diagnóstico/revisão em js-03: escolha uma missão, explique o resultado e retome a unidade em sessões adicionais se necessário. | First / then / finally: Predict the order of callbacks and promises. |
| 22 | Em js-20 e js-22, trate sucesso e rejeição com async/await. | Em sql-03, faça uma consulta ligando chamado e responsável. Vídeos com início e parada em Teoria e resumo A4. Diagnóstico/revisão em js-04: escolha uma missão, explique o resultado e retome a unidade em sessões adicionais se necessário. | When / while: Describe what the app does while a request is pending. |
| 23 | Em node-02, pratique módulos e configuração de ambiente. | Em ts-03, represente dois resultados possíveis e explique como o código distingue os casos. Vídeos com início e parada em Teoria e resumo A4. | Can / cannot: Explain which states a ticket can have. |
## Dias 24–30 · Cliente HTTP antes do servidor

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 24 | DNS e URL | Decomponha domínio porta path e query e compare chamadas com curl. | Explain the topic "DNS e URL" with an example and one failure. |
| 25 | Métodos e status | Envie GET e POST para uma API local e registre status headers e corpo. | Explain the topic "Métodos e status" with an example and one failure. |
| 26 | JSON externo | Valide uma resposta e recuse campo ausente antes de usar o dado. | Explain the topic "JSON externo" with an example and one failure. |
| 27 | Falhas de rede | Compare conexão recusada timeout e resposta 404 em cliente controlado. | Explain the topic "Falhas de rede" with an example and one failure. |
| 28 | Headers e HTTPS | Inspecione Content-Type e descreva onde TLS protege o transporte. | Explain the topic "Headers e HTTPS" with an example and one failure. |
| 29 | Paginação no cliente | Consuma duas páginas e teste resposta vazia e página inválida. | Explain the topic "Paginação no cliente" with an example and one failure. |
| 30 | Cliente próprio | Adapte o cliente a outro recurso e teste payload malformado. | Explain the topic "Cliente próprio" with an example and one failure. |
## Dias 31–31 · Fundamentos em rotação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 31 | Em node-06, observe método, rota e status no HTTP nativo. | Descreva uma requisição válida e uma inválida para o TicketAtlas. | Question forms: Ask me about an HTTP request and its response. |
## Dias 32–36 · HTTP nativo antes de Express

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 32 | Servidor node:http | Exponha health com status e Content-Type explícitos; consulte node-06. | Explain the topic "Servidor node:http" with an example and one failure. |
| 33 | Router manual | Separe método e caminho e devolva 404 para rota desconhecida. | Explain the topic "Router manual" with an example and one failure. |
| 34 | Corpo e limites | Leia JSON e rejeite corpo malformado ou maior que o limite. | Explain the topic "Corpo e limites" with an example and one failure. |
| 35 | CRUD nativo | Crie e consulte um chamado com regra fora do handler. | Explain the topic "CRUD nativo" with an example and one failure. |
| 36 | Variação HTTP | Adicione atualização e exclusão e teste ID inexistente antes de comparar com Express. | Explain the topic "Variação HTTP" with an example and one failure. |
## Dias 37–42 · API Express do TicketAtlas

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 37 | Crie em Express uma rota para listar chamados em memória. | Inspecione método, status e corpo da resposta pelo terminal. | Present simple: Describe what the list endpoint returns. |
| 38 | Crie a rota de abertura de chamado. | Escreva um teste para título ausente e veja a falha antes de corrigir. | Must / should: Explain what a user must provide to open a ticket. |
| 39 | Implemente uma transição de status. | Revise ts-03 e teste uma transição recusada. | Allowed to: Describe a valid and an invalid status change. |
| 40 | Modele e versione o schema de chamados em PostgreSQL. | Em sql-07, pratique a parte de migrations. Reserve paginação para o dia 61. | Because / so: Explain why you added a database constraint. |
| 41 | Persista abertura e listagem de chamados. | Reaplique filtro e ordenação de sql-02 e rode o teste da rota. | How many / how much: Discuss filters, ordering and the number of results. |
| 42 | Refaça uma rota simples sem copiar a anterior. | Mude uma regra, ajuste o teste e explique a falha que encontrou. | Past simple: Walk me through a bug you fixed. |
## Dias 43–56 · Ponte de HTML, CSS, DOM e eventos

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 43 | HTML semântico: primeira página | Crie uma página de pedra, papel e tesoura com título, explicação, três botões e uma área de resultado. Confira a estrutura no inspetor. Sem lógica de jogo ainda. Vídeos com início e parada em Teoria e resumo A4. | Describe the purpose of each element. |
| 44 | CSS essencial e box model | Aplique seletores, cores, espaçamento e borda. Compare margin e padding no inspetor. Faça um resumo A4 com o desenho de uma caixa. Vídeos com início e parada em Teoria e resumo A4. | Explain margin and padding. |
| 45 | Layout com Flexbox ou Grid | Organize as escolhas do jogo e teste a página a 360 e 1280 pixels. Garanta foco visível e botões utilizáveis pelo teclado. | Describe how the layout changes on a small screen. |
| 46 | JavaScript no navegador | Conecte um arquivo JS à página, observe console e carregamento com defer. Compare o ambiente do navegador com Node. | Compare browser JavaScript with Node. |
| 47 | DOM: ler e alterar a página | Selecione a área de resultado e altere seu textContent. Faça a página mostrar uma mensagem a partir de um dado. Vídeos com início e parada em Teoria e resumo A4. | Explain how data becomes visible text. |
| 48 | Eventos de clique | Associe uma ação a cada escolha e mostre qual botão foi usado. Teste também com teclado. Vídeos com início e parada em Teoria e resumo A4. | Explain what happens after a click. |
| 49 | Jogo: regra de uma rodada | Escreva uma função que receba as duas escolhas e devolva empate, vitória ou derrota. Teste as nove combinações sem envolver a tela. Vídeos com início e parada em Teoria e resumo A4. | Explain the outcome of a round. |
| 50 | Jogo: conectar escolha e resultado | Sorteie a escolha do computador e conecte a regra da rodada à interface. Registre escolha e resultado para depurar. Vídeos com início e parada em Teoria e resumo A4. | Walk through one complete round. |
| 51 | Jogo: placar e reinício | Mantenha o placar em um objeto e atualize a tela após cada rodada. Reinicie estado e resultado com um botão. Vídeos com início e parada em Teoria e resumo A4. | Explain how reset changes the state. |
| 52 | Formulários e validação | Crie um formulário de chamado com label, título obrigatório e mensagem de erro. Trate submit e preserve o que foi digitado após rejeição. Vídeos com início e parada em Teoria e resumo A4. | Explain why a form was rejected. |
| 53 | Lista de chamados com DOM | Renderize um array sintético com createElement e textContent. Teste título com caracteres especiais e uma lista vazia. Vídeos com início e parada em Teoria e resumo A4. | Describe an empty list state. |
| 54 | Consumo de API com fetch | Use a API Express local do TicketAtlas. Mostre carregamento, sucesso e erro; verifique response.ok e observe a aba Network. Vídeos com início e parada em Teoria e resumo A4. | Describe a failed network request. |
| 55 | Formulário conectado à API | Envie um chamado, trate validação da API e atualize a lista. Explique por que validar no cliente e no servidor. Vídeos com início e parada em Teoria e resumo A4. | Trace a form submission to the API. |
| 56 | Transferência para React | Refaça sozinho uma pequena mudança na versão DOM. Desenhe entrada, estado e renderização e explique como isso prepara componentes e estado em React. Vídeos com início e parada em Teoria e resumo A4. | Explain what you can implement without following a tutorial. |
## Dias 57–61 · TypeScript aplicado antes de React

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 57 | Contratos TS | Use ts-01 e ts-02 para separar DTO de entrada e modelo interno. | Explain the topic "Contratos TS" with an example and one failure. |
| 58 | Narrowing aplicado | Use ts-03 para representar sucesso e falha por discriminated union. | Explain the topic "Narrowing aplicado" with an example and one failure. |
| 59 | Generics aplicados | Use ts-04 para um resultado paginado e uma constraint verificável. | Explain the topic "Generics aplicados" with an example and one failure. |
| 60 | Tipos utilitários | Use ts-05 e ts-06 para atualização parcial e composição de contratos. | Explain the topic "Tipos utilitários" with an example and one failure. |
| 61 | Runtime boundary | Use ts-07 e ts-08 para validar unknown e provar que asserção não valida JSON. | Explain the topic "Runtime boundary" with an example and one failure. |
## Dias 62–67 · TicketAtlas com React após a ponte

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 62 | Em React/TypeScript, mostre a lista vinda da API. | Revise destructuring em js-10. Confira no navegador os estados de carregamento e erro. Vídeos com início e parada em Teoria e resumo A4. | Present continuous: Describe what the UI shows while data is loading. |
| 63 | Conecte o formulário de abertura. | Revise spread/rest em js-11. Siga a resposta de entrada inválida até a tela. Vídeos com início e parada em Teoria e resumo A4. | Imperatives: Guide me through opening a ticket in your app. |
| 64 | Conecte a mudança de status. | Escreva um roteiro curto para outra pessoa demonstrar o fluxo. Vídeos com início e parada em Teoria e resumo A4. | Sequencing: Demo how to change a ticket status. |
| 65 | Depure um erro atravessando tela, API e banco. | Registre hipótese, observação e correção. Vídeos com início e parada em Teoria e resumo A4. | Cause and effect: Explain how you traced a bug across three layers. |
| 66 | Refaça uma mudança pequena de ponta a ponta com documentação. | Rode os testes e explique a decisão sem consultar a IA. Vídeos com início e parada em Teoria e resumo A4. | Clarification: Ask me two questions before changing a requirement. |
| 67 | Escolha um módulo para evoluir em NestJS. | Compare controller, validação e serviço com a versão Express. | Comparatives: Compare an Express route and a NestJS controller. |
## Dias 68–72 · Java básico antes de Spring

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 68 | JDK JVM e compilação | Compile um programa e diferencie erro de compilação e exceção; apoio java-01. | Explain the topic "JDK JVM e compilação" with an example and one failure. |
| 69 | Tipos Java | Compare divisão inteira e decimal e preveja conversões. | Explain the topic "Tipos Java" with an example and one failure. |
| 70 | Controle e métodos | Teste limite abaixo igual e acima em uma regra de negócio; apoio java-01. | Explain the topic "Controle e métodos" with an example and one failure. |
| 71 | Arrays e String | Percorra uma lista e compare igualdade de conteúdo e referência. | Explain the topic "Arrays e String" with an example and one failure. |
| 72 | Packages e debugger | Separe dois arquivos em packages e investigue uma variável em breakpoint. | Explain the topic "Packages e debugger" with an example and one failure. |
## Dias 73–77 · Java OO

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 73 | Classes e invariantes | Modele conta que recusa estado inválido sem expor campos; apoio java-02. | Explain the topic "Classes e invariantes" with an example and one failure. |
| 74 | Composição e interfaces | Conecte manualmente uma notificação e substitua por fake no teste. | Explain the topic "Composição e interfaces" with an example and one failure. |
| 75 | Records e enums | Represente dados imutáveis e estados e compare com classe mutável. | Explain the topic "Records e enums" with an example and one failure. |
| 76 | Equals e hashCode | Observe a inclusão de objetos equivalentes em Set. | Explain the topic "Equals e hashCode" with an example and one failure. |
| 77 | Variação OO | Implemente regra de estoque e explique a composição escolhida. | Explain the topic "Variação OO" with an example and one failure. |
## Dias 78–83 · Biblioteca Java

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 78 | Coleções | Escolha List Set e Map para ordem unicidade e busca; apoio java-03. | Explain the topic "Coleções" with an example and one failure. |
| 79 | Generics e comparadores | Ordene relatório por dois critérios mantendo os tipos. | Explain the topic "Generics e comparadores" with an example and one failure. |
| 80 | Exceções e Optional | Distinga entrada inválida recurso ausente e falha de infraestrutura. | Explain the topic "Exceções e Optional" with an example and one failure. |
| 81 | Lambdas e Streams | Compare filtro e agregação com laço; apoio java-03. | Explain the topic "Lambdas e Streams" with an example and one failure. |
| 82 | Datas e dinheiro | Teste prazo com java.time e valor com BigDecimal e arredondamento explícito. | Explain the topic "Datas e dinheiro" with an example and one failure. |
| 83 | Arquivos Java | Leia dados sintéticos e trate arquivo ausente com try-with-resources. | Explain the topic "Arquivos Java" with an example and one failure. |
## Dias 84–88 · Ferramentas e concorrência Java

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 84 | Maven | Reproduza build no terminal e explique source test e dependências. | Explain the topic "Maven" with an example and one failure. |
| 85 | JUnit | Parametrize testes dos limites de uma regra. | Explain the topic "JUnit" with an example and one failure. |
| 86 | Mocks e fakes | Teste com repositório fake e justifique quando usar Mockito. | Explain the topic "Mocks e fakes" with an example and one failure. |
| 87 | Threads e corrida | Reproduza perda de atualização em incrementos concorrentes de laboratório. | Explain the topic "Threads e corrida" with an example and one failure. |
| 88 | Executores e sincronização | Corrija a corrida e explique o limite da estratégia. | Explain the topic "Executores e sincronização" with an example and one failure. |
## Dias 89–95 · Java em paralelo com TypeScript

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 89 | java-01: métodos, tipos e controle de fluxo. | Compare com a tipagem TypeScript e rode um teste JUnit. | Present simple: Explain a Java method and what it returns. |
| 90 | TicketAtlas: implemente o módulo escolhido em NestJS. | Preserve um caso de aceitação que já existia em Express. | Used to / now: Describe how the module changed after moving to NestJS. |
| 91 | java-02: classes, records, enums e interfaces. | Desenhe conta e movimentação do LedgerFlow. | Can / could: Explain how you could model an account in Java. |
| 92 | sql-04: pratique commit e rollback. | Explique o que deve acontecer se uma transferência falhar no meio. | If … fails: Describe what should happen when a transfer fails. |
| 93 | java-03: coleções e streams. | Compare uma operação com a mesma ideia estudada na js-09. | Similar to: Compare a Java stream operation with a JavaScript array method. |
| 94 | TicketAtlas: melhore um teste de integração. | Registre o que NestJS facilitou e onde ainda existe complexidade. Vídeos com início e parada em Teoria e resumo A4. | Should have: Explain what an integration test should cover. |
| 95 | LedgerFlow: implemente uma regra de conta em Java puro. | Escreva um teste de rejeição com JUnit. Vídeos com início e parada em Teoria e resumo A4. | Given / when / then: Describe a JUnit test aloud. |
## Dias 96–105 · Java sem Spring

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 96 | CLI Java | Execute regra de conta pelo terminal sem dependência HTTP. | Explain the topic "CLI Java" with an example and one failure. |
| 97 | Persistência Java | Salve e recarregue arquivo e rejeite formato inválido. | Explain the topic "Persistência Java" with an example and one failure. |
| 98 | JDBC | Consulte PostgreSQL com PreparedStatement e feche recursos corretamente. | Explain the topic "JDBC" with an example and one failure. |
| 99 | Transação JDBC | Simule falha entre dois updates e comprove rollback. | Explain the topic "Transação JDBC" with an example and one failure. |
| 100 | HttpClient JDK | Consuma TicketAtlas e trate status de erro e timeout. | Explain the topic "HttpClient JDK" with an example and one failure. |
| 101 | HttpServer JDK | Exponha health e uma consulta usando servidor do JDK. | Explain the topic "HttpServer JDK" with an example and one failure. |
| 102 | JSON Java | Use biblioteca adequada e rejeite entrada antes do domínio. | Explain the topic "JSON Java" with an example and one failure. |
| 103 | Injeção manual | Monte serviço e repositório e substitua persistência em teste. | Explain the topic "Injeção manual" with an example and one failure. |
| 104 | Integração Java | Execute mudança do HTTP ao banco com teste de erro. | Explain the topic "Integração Java" with an example and one failure. |
| 105 | Variação Java puro | Adicione regra própria e explique o que Spring automatizará. | Explain the topic "Variação Java puro" with an example and one failure. |
## Dias 106–112 · Java em paralelo com TypeScript

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 106 | Spring Boot: exponha uma operação pequena do LedgerFlow. | Compare a rota com o que você escreveu em Express e NestJS. Vídeos com início e parada em Teoria e resumo A4. | Where / how: Walk me through a Spring endpoint. |
| 107 | Conecte uma consulta do LedgerFlow ao PostgreSQL. | Confira migration e ordenação do extrato. Vídeos com início e parada em Teoria e resumo A4. | From … to …: Trace a query from Spring to PostgreSQL. |
| 108 | Acrescente a primeira transferência. | Demonstre rollback em caso de falha. Vídeos com início e parada em Teoria e resumo A4. | Either … or: Explain the two valid outcomes of a transfer. |
| 109 | Em sql-05, observe duas operações concorrentes. | Use o cenário para planejar um teste de saldo no LedgerFlow. | At the same time: Explain what concurrent requests might do. |
| 110 | Rode o teste concorrente e investigue o resultado. | Registre a decisão e o limite da estratégia usada. Vídeos com início e parada em Teoria e resumo A4. | Evidence language: Tell me what your test proves and what remains unclear. |
| 111 | TicketAtlas: revise um fluxo React e uma resposta de erro da API. | Escolha um fluxo que faria sentido ter no celular. Vídeos com início e parada em Teoria e resumo A4. | Polite requests: Role-play a user reporting a confusing error. |
| 112 | Demonstre os dois projetos e escolha a próxima lacuna. | Faça uma mudança curta em cada linguagem e registre a ajuda necessária. Vídeos com início e parada em Teoria e resumo A4. | Present perfect: Summarize what you have built in each project. |
## Dias 113–124 · C e memória

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 113 | Compilação C | Compile dois arquivos com header e diferencie compilador e linker. | Explain the topic "Compilação C" with an example and one failure. |
| 114 | Tipos C | Inspecione tamanhos e formatos ao imprimir valores. | Explain the topic "Tipos C" with an example and one failure. |
| 115 | Strings C | Copie texto com limite e teste entrada maior que o buffer. | Explain the topic "Strings C" with an example and one failure. |
| 116 | Structs | Passe chamado por valor e ponteiro e compare resultado. | Explain the topic "Structs" with an example and one failure. |
| 117 | Ponteiros | Desenhe endereço e conteúdo e confira no debugger. | Explain the topic "Ponteiros" with an example and one failure. |
| 118 | Stack e heap | Compare escopo e tempo de vida de memória local e alocada. | Explain the topic "Stack e heap" with an example and one failure. |
| 119 | Malloc e free | Aloque lista e libere recursos em sucesso e erro. | Explain the topic "Malloc e free" with an example and one failure. |
| 120 | Realloc | Amplie coleção sem perder ponteiro original na falha. | Explain the topic "Realloc" with an example and one failure. |
| 121 | Sanitizers | Investigue um acesso inválido em laboratório descartável. | Explain the topic "Sanitizers" with an example and one failure. |
| 122 | CRUD terminal C | Crie liste e atualize chamados com limites de texto e ID. | Explain the topic "CRUD terminal C" with an example and one failure. |
| 123 | Arquivos C | Salve e recarregue dados e trate falha de abertura e formato. | Explain the topic "Arquivos C" with an example and one failure. |
| 124 | Variação C | Adicione exclusão e confira comportamento e liberação de memória. | Explain the topic "Variação C" with an example and one failure. |
## Dias 125–132 · TCP e HTTP em C

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 125 | Socket | Abra conexão local e identifique bind listen e accept. | Explain the topic "Socket" with an example and one failure. |
| 126 | Fragmentação TCP | Envie mensagem em duas partes e acumule até completar o formato. | Explain the topic "Fragmentação TCP" with an example and one failure. |
| 127 | Request line | Interprete método e caminho com rejeição de linha malformada. | Explain the topic "Request line" with an example and one failure. |
| 128 | Headers e corpo C | Respeite Content-Length sem supor uma leitura única. | Explain the topic "Headers e corpo C" with an example and one failure. |
| 129 | Resposta HTTP C | Envie status headers e corpo coerentes e feche a conexão. | Explain the topic "Resposta HTTP C" with an example and one failure. |
| 130 | CRUD HTTP C | Conecte criação e consulta ao CRUD existente sem misturar domínio e socket. | Explain the topic "CRUD HTTP C" with an example and one failure. |
| 131 | Atualizar e excluir C | Teste ID ausente e corpo inválido nas operações restantes. | Explain the topic "Atualizar e excluir C" with an example and one failure. |
| 132 | Limites HTTP C | Teste corpo truncado tamanho excessivo e encoding não suportado e documente o subconjunto. | Explain the topic "Limites HTTP C" with an example and one failure. |
## Dias 133–147 · Complete JS, TS e SQL aplicando nos projetos

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 133 | js-13: classes e protótipos. | Compare uma regra simples com uma classe Java já estudada. Vídeos com início e parada em Teoria e resumo A4. Diagnóstico/revisão em js-05: escolha uma missão, explique o resultado e retome a unidade em sessões adicionais se necessário. | Definitions: Explain what a prototype is with a simple example. |
| 134 | ts-04: funções e generics. | Tipe o retorno de uma função de listagem e confira a inferência. Vídeos com início e parada em Teoria e resumo A4. | Any / each: Explain what a generic function can reuse. |
| 135 | sql-06: índices e EXPLAIN. | Compare dois planos para a consulta de chamados e registre o que mudou. | Before / after: Compare two database query plans. |
| 136 | js-14: comportamento de this. | Investigue o que acontece ao passar um método como callback. Vídeos com início e parada em Teoria e resumo A4. Diagnóstico/revisão em js-06: escolha uma missão, explique o resultado e retome a unidade em sessões adicionais se necessário. | Depends on: Explain why the value of this can change. |
| 137 | ts-05: tipos utilitários. | Modele os dados de atualização de um chamado e teste um campo indevido. | Pick / omit: Explain which fields belong in an update request. |
| 138 | js-15: iteráveis e generators. | Consuma uma sequência de itens e observe quando cada valor é calculado. Diagnóstico/revisão em js-07: escolha uma missão, explique o resultado e retome a unidade em sessões adicionais se necessário. | One at a time: Describe how a generator yields values. |
| 139 | js-16: expressões regulares. | Teste valores válidos e inválidos para um identificador de chamado. Diagnóstico/revisão em js-08: escolha uma missão, explique o resultado e retome a unidade em sessões adicionais se necessário. | Examples and exceptions: Describe valid and invalid ticket identifiers. |
| 140 | ts-06: classes abstratas e composição. | Compare duas formas de organizar uma dependência do TicketAtlas. Vídeos com início e parada em Teoria e resumo A4. | Instead of: Explain a trade-off between composition and inheritance. |
| 141 | js-17 e ts-07: módulos, unknown, never e any. | Exporte uma função pequena e refine um dado de entrada antes de usá-lo. Vídeos com início e parada em Teoria e resumo A4. | Might / may: Explain what an unknown input might contain. |
| 142 | js-24 e ts-08: JSON, strict e validação em execução. | Teste JSON malformado e JSON válido com campos incorretos. | Even if: Explain why valid JSON can still contain invalid data. |
| 143 | sql-07: complete seed e paginação. | Teste duas páginas da listagem com ordenação estável. | Order and position: Explain why stable ordering matters for pagination. |
| 144 | js-25 e js-26: imutabilidade, legibilidade e coesão. | Refatore uma função e confirme que os testes existentes continuam verdes. Vídeos com início e parada em Teoria e resumo A4. | Refactoring verbs: Summarize a change that preserved behavior. |
| 145 | sql-08: segurança, N+1 e operação. | Verifique quantas consultas uma listagem do LedgerFlow dispara. | How often: Explain how you noticed too many database queries. |
| 146 | js-27: Big O. | Compare a busca em array com a busca em mapa e explique o custo de preparar o mapa. | Scales with: Compare the cost of looking up items in two structures. |
| 147 | Revise as unidades pendentes dos três blocos. | Faça uma mudança no TicketAtlas que passe por TypeScript, JavaScript em execução e SQL. Registre o teste e o que fez com autonomia. Vídeos com início e parada em Teoria e resumo A4. | Past vs. present: Compare what you could do at the start and now. |
## Dias 148–153 · Python aplicado cedo

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 148 | Python e venv | Execute script isolado e compare listas e dicionários com JS. | Explain the topic "Python e venv" with an example and one failure. |
| 149 | CSV e JSON Python | Converta chamados sintéticos validando campos obrigatórios. | Explain the topic "CSV e JSON Python" with an example and one failure. |
| 150 | Funções e exceções Python | Separe transformação de I/O e relate a linha inválida. | Explain the topic "Funções e exceções Python" with an example and one failure. |
| 151 | HTTP Python | Consuma API local e trate status erro de conexão e timeout. | Explain the topic "HTTP Python" with an example and one failure. |
| 152 | Testes Python | Use fixtures de transformação válida vazia e inválida sem rede externa. | Explain the topic "Testes Python" with an example and one failure. |
| 153 | Variação Python | Produza outro relatório e compare manutenção com Node. | Explain the topic "Variação Python" with an example and one failure. |
## Dias 154–163 · Prática de Node e revisão do TicketAtlas

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 154 | node-03: arquivos e caminhos | Leia um conjunto pequeno de chamados a partir de um arquivo e trate a ausência do arquivo. Um caso feliz e um erro reproduzível. Vídeos com início e parada em Teoria e resumo A4. | Error vocabulary: Explain how you handle a missing file. |
| 155 | node-04: buffers, streams e backpressure | Compare ler tudo em memória com processar registros aos poucos. Explique o que acontece se o leitor for mais rápido que o destino. Vídeos com início e parada em Teoria e resumo A4. | Too fast / too slow: Describe what happens when a stream consumer falls behind. |
| 156 | node-05: eventos e timers | Observe a ordem de dois eventos e limpe um listener após o uso. Previsão escrita e execução comparadas. Vídeos com início e parada em Teoria e resumo A4. | Before / after: Explain when a listener runs and when it is removed. |
| 157 | node-07: processos, logs e encerramento | Revise como a API fecha conexões ao encerrar. Demonstre uma saída limpa com log legível. Vídeos com início e parada em Teoria e resumo A4. | Must finish: Describe graceful shutdown for your API. |
| 158 | TicketAtlas: filtro e paginação | Aplique a consulta de paginação ao endpoint e depois à tela React. Compare duas páginas com ordenação estável. Vídeos com início e parada em Teoria e resumo A4. | User instructions: Show me how to filter and page through tickets. |
| 159 | Java: exceções e validação de domínio | Escolha uma operação inválida do LedgerFlow e escreva o teste antes da correção. A falha preserva o estado da conta. | Should reject: Explain how a domain rule protects an account. |
| 160 | TicketAtlas: formulário e acessibilidade | Percorra criação de chamado só com teclado e confira mensagens de erro. Um erro corrigido e reprodução anotada. Vídeos com início e parada em Teoria e resumo A4. | Polite feedback: Describe an accessibility issue and suggest a fix. |
| 161 | Revisão de JavaScript assíncrono | Revisite js-21 e js-23 com promises e timers. Explique um resultado inesperado. Uma previsão conferida e uma rejeição tratada. Vídeos com início e parada em Teoria e resumo A4. | Prediction: Explain which async result you expected first. |
| 162 | Java: generics e coleções | Escolha uma estrutura para agrupar movimentações por conta e compare com um Map em TS. Explique a escolha e cubra coleção vazia. | Grouping: Explain how you group transactions by account. |
| 163 | Revisão de autonomia | Reescreva uma função do TicketAtlas sem olhar a implementação anterior. Rode um teste e registre a ajuda usada. Vídeos com início e parada em Teoria e resumo A4. | Reflection: Describe what you rewrote and where you needed help. |
## Dias 164–173 · Segurança e qualidade nas duas APIs

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 164 | TicketAtlas: identidade e acesso | Desenhe os casos de autor, responsável e usuário sem acesso. Uma tabela de permissões por ação. Vídeos com início e parada em Teoria e resumo A4. | Permission language: Explain who can open, assign and update a ticket. |
| 165 | TicketAtlas: autenticação em NestJS | Proteja uma rota e use o cliente HTTP para verificar a resposta sem credencial. Teste de autenticação com sucesso e falha. Vídeos com início e parada em Teoria e resumo A4. | Without / with: Compare authenticated and unauthenticated requests. |
| 166 | LedgerFlow: Spring Security | Proteja a consulta de extrato e compare o fluxo com um guard do NestJS. Teste para titular e outra conta. Vídeos com início e parada em Teoria e resumo A4. | Only if: Explain when a customer can see an account statement. |
| 167 | SQL: autorização e dados de teste | Verifique quais dados cada operação precisa acessar e monte registros sintéticos. Demonstre que um usuário só consulta recursos permitidos. Vídeos com início e parada em Teoria e resumo A4. | Minimal access: Describe which data each role needs. |
| 168 | TicketAtlas: respostas de erro | Padronize uma resposta de validação e conecte a mensagem ao formulário. Teste de API e demonstração na tela. Vídeos com início e parada em Teoria e resumo A4. | Plain-language errors: Rewrite an API error as a message to a user. |
| 169 | LedgerFlow: persistência com JPA | Revise entidades, relacionamentos e o limite de uma transação. Explique uma consulta gerada e verifique seu resultado. Vídeos com início e parada em Teoria e resumo A4. | Process explanation: Describe when a database transaction starts and ends. |
| 170 | LedgerFlow: integração com PostgreSQL | Valide o schema e rode um caso de transferência em banco de teste. Resultado que pode ser reproduzido em ambiente limpo. Vídeos com início e parada em Teoria e resumo A4. | Reproduction steps: Tell another developer how to run a database test. |
| 171 | TicketAtlas: contrato da API | Documente uma rota, incluindo entrada, resposta e erro. Um teste que falha quando o contrato muda. | Contract language: Explain which API change would break a client. |
| 172 | React: sessão e navegação | Trate a expiração da sessão na tela de chamados. Demonstre o retorno ao login sem perder a explicação do erro. | When a session expires: Role-play helping a user sign in again. |
| 173 | Revisão cruzada | Compare validação, DI e autorização em Express, NestJS e Spring. Explique as diferenças usando código seu. Vídeos com início e parada em Teoria e resumo A4. | Compare and justify: Explain how validation differs across your two stacks. |
## Dias 174–183 · Consistência, automação e RAG

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 174 | LedgerFlow: idempotência | Defina o comportamento para requisição repetida e mesma chave com dados diferentes. Casos de teste para repetição e conflito. | Repeated requests: Explain idempotency to a teammate using an example. |
| 175 | TicketAtlas: automação de chamados atrasados | Use SQL para selecionar chamados abertos além do prazo e gere um resumo em TypeScript. Teste o limite de 48 horas. | Time expressions: Explain when a ticket becomes overdue. |
| 176 | TicketAtlas: reexecução do job | Simule falha e nova tentativa. Verifique que o mesmo chamado não gera dois avisos na mesma execução lógica. | Retry language: Explain what the job should do after a failure. |
| 177 | LedgerFlow: reconciliação | Compare o efeito de uma transferência nos dois lados e no extrato. Demonstre que débito e crédito conciliam. | Both / neither: Describe how you reconcile both sides of a transfer. |
| 178 | SQL: planos e índices em contexto | Meça uma consulta de extrato antes e depois de uma mudança. Plano, volume de dados e observação registrados. | Measurement language: Describe a performance observation with numbers. |
| 179 | TicketAtlas: Docker Compose | Suba aplicação e PostgreSQL com dados de demonstração. Outra pessoa consegue iniciar pelo README. | Setup instructions: Guide me through starting TicketAtlas locally. |
| 180 | LedgerFlow: Docker Compose | Suba API, banco e migrations em ambiente limpo. Smoke test da consulta de extrato. | Verification language: Explain how to check that LedgerFlow is running. |
| 181 | TicketAtlas: recuperação de guias para RAG | Use alguns guias sintéticos e compare quais trechos aparecem para perguntas conhecidas. Comece pela busca textual no PostgreSQL. | Source vocabulary: Explain how your search selects relevant guides. |
| 182 | TicketAtlas: resposta com fontes em TypeScript | Passe os trechos ao modelo, valide a saída e confira se as fontes citadas vieram da busca. Use um provedor simulado nos testes. | Attribution: Answer a question and say which guide supports the answer. |
| 183 | TicketAtlas: avalie respostas e falhas do RAG | Teste uma pergunta respondida pelos guias, outra sem cobertura e um timeout. Registre as fontes e avalie se embeddings ajudariam. | Uncertainty: Say that a guide lacks the answer and explain what you checked. |
## Dias 184–193 · Linux operacional

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 184 | Usuários | Execute processo com usuário dedicado e explique permissões. | Explain the topic "Usuários" with an example and one failure. |
| 185 | Permissões da API | Reproduza e corrija acesso negado a configuração de laboratório. | Explain the topic "Permissões da API" with an example and one failure. |
| 186 | Sinais | Observe PID envie encerramento e confira recursos liberados. | Explain the topic "Sinais" with an example and one failure. |
| 187 | Portas | Diagnostique porta ocupada e diferencie processo parado de DNS inválido. | Explain the topic "Portas" with an example and one failure. |
| 188 | Bash | Valide argumento de script e propague exit code da execução. | Explain the topic "Bash" with an example and one failure. |
| 189 | SSH | Configure acesso de laboratório e confira permissões da chave. | Explain the topic "SSH" with an example and one failure. |
| 190 | Systemd | Crie serviço em Linux compatível e investigue inicialização pelo journal. | Explain the topic "Systemd" with an example and one failure. |
| 191 | Agendamento Linux | Execute tarefa com ambiente explícito e saída registrada. | Explain the topic "Agendamento Linux" with an example and one failure. |
| 192 | Proxy e TLS | Desenhe o caminho até a API e configure proxy local documentando TLS. | Explain the topic "Proxy e TLS" with an example and one failure. |
| 193 | Variação Linux operacional | Recupere API que não inicia e registre hipótese comando e evidência. | Explain the topic "Variação Linux operacional" with an example and one failure. |
## Dias 194–201 · Docker antes do pipeline

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 194 | Imagem e container | Inspecione comando processo e logs da API em container. | Explain the topic "Imagem e container" with an example and one failure. |
| 195 | Dockerfile | Explique contexto cópia instalação e cache do build. | Explain the topic "Dockerfile" with an example and one failure. |
| 196 | Multi-stage | Separe build e runtime e execute sem root. | Explain the topic "Multi-stage" with an example and one failure. |
| 197 | Volume e rede | Conecte API e banco e prove persistência após recriar container. | Explain the topic "Volume e rede" with an example and one failure. |
| 198 | Configuração container | Passe configuração sem gravar segredo na imagem. | Explain the topic "Configuração container" with an example and one failure. |
| 199 | Compose health | Espere readiness antes de aceitar tráfego. | Explain the topic "Compose health" with an example and one failure. |
| 200 | Debug Docker | Diagnostique porta incorreta variável ausente e processo encerrado. | Explain the topic "Debug Docker" with an example and one failure. |
| 201 | Variação Docker | Reconstrua ambiente limpo com dados sintéticos e instruções. | Explain the topic "Variação Docker" with an example and one failure. |
## Dias 202–211 · Operação e qualidade do fluxo web

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 202 | TicketAtlas: logs estruturados | Acompanhe uma requisição entre tela e backend por um identificador. Encontre o log de um erro de validação. | Timeline: Walk me through one request using its logs. |
| 203 | LedgerFlow: health e métricas | Observe latência e taxa de erros antes de induzir uma falha local. Evidência de como você percebeu a degradação. | Symptoms and causes: Give a short update about service degradation. |
| 204 | React web: detalhe do chamado | Conecte a lista à página de detalhe. Demonstre o fluxo com um chamado válido. Vídeos com início e parada em Teoria e resumo A4. | User story: Explain what someone needs from the ticket detail page. |
| 205 | React web: estados de tela | Verifique carregamento, lista vazia e resposta de erro usando a API. Vídeos com início e parada em Teoria e resumo A4. | Contrast states: Describe loading, empty and error states in the browser. |
| 206 | Java: transferência concorrente | Repita a corrida com entradas diferentes e revise o resultado do banco. Explique qual invariante o teste protege. | Invariant language: Explain what must remain true under concurrent transfers. |
| 207 | React web: acesso e rota inválida | Teste a navegação para um chamado inexistente e para um chamado sem permissão. Vídeos com início e parada em Teoria e resumo A4. | Permission scenario: Role-play a user who cannot access a ticket. |
| 208 | TypeScript: contrato web e móvel | Confira quais tipos e casos de teste podem ser usados pelas duas interfaces. Uma mudança de contrato identificada por teste. Vídeos com início e parada em Teoria e resumo A4. | Concise status update: Report a release check and one remaining risk. |
| 209 | React web: recuperação de falha | Simule indisponibilidade da API e ofereça nova tentativa sem duplicar a ação. Vídeos com início e parada em Teoria e resumo A4. | Integration vocabulary: Explain how a ticket could become a Salesforce Case. |
| 210 | Entrega em ambiente de teste | Rode build e testes em CI, faça um smoke test do fluxo React e registre a URL ou os comandos de reprodução. Vídeos com início e parada em Teoria e resumo A4. | Demo language: Narrate a successful run and a simulated failure. |
| 211 | Revisão de operação | Investigue um cenário de erro com logs e testes. Linha do tempo curta, hipótese e próximo passo. | Incident recap: Give a short timeline and name the next action. |
## Dias 212–220 · Autonomia e portfólio

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 212 | Auditoria de cobertura | Confira as 27 unidades JS, 8 TS, 8 SQL e 7 Node e retome o primeiro assunto sem evidência. Lista do que ainda precisa de prática. | Self-assessment: Tell me which skill you need to practice and why. |
| 213 | TicketAtlas: requisito novo | Implemente um filtro ou uma regra de acesso sem consultar uma solução anterior. Mudança, teste e explicação do erro encontrado. | Clarify scope: Ask me questions about a new TicketAtlas feature. |
| 214 | LedgerFlow: requisito novo | Implemente uma regra de transferência e verifique rejeição e persistência. Teste reproduzível e decisão registrada. | Defend a decision: Explain a transfer rule and a rejected alternative. |
| 215 | SQL: desafio de debugging | Investigue consulta lenta, resultado duplicado ou página inconsistente. Mostre a reprodução e compare a correção. | Debugging narrative: Describe a SQL issue, your hypothesis and the fix. |
| 216 | TicketAtlas: revisão do fluxo web | Demonstre abertura de chamado, falha e recuperação no React. Registre evidência para o portfólio. | User support: Explain how to recover from a network error on the web. |
| 217 | Revisão de código | Revise um diff de cada projeto pensando em legibilidade, dados e falhas. Dois achados com reprodução ou evidência. | Code review: Give specific, polite feedback on a small change. |
| 218 | Documentação do TicketAtlas | Escreva instruções de execução e registre o contrato de um fluxo completo. Uma pessoa consegue reproduzir o fluxo pelo README. | Portfolio pitch: Present TicketAtlas to a recruiter in one minute. |
| 219 | Documentação do LedgerFlow | Descreva invariantes, modelo e teste de concorrência. README com diagrama e evidência de consistência. | Technical pitch: Present LedgerFlow and its concurrency test in one minute. |
| 220 | Entrevista prática | Explique uma decisão em TypeScript e outra em Java e depure um caso curto. Registre o que conseguiu explicar sem ajuda. | Interview practice: Answer follow-ups on both projects and summarize your progress. |
## Dias 221–230 · Revisão dos dois projetos

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 221 | TS e unions | Modele transições e teste um estado inválido. | Explain valid ticket states. |
| 222 | Java e coleções | Agrupe movimentações por conta. | Explain your choice of collection. |
| 223 | PostgreSQL e joins | Liste chamados com e sem responsável. | Compare inner and left joins. |
| 224 | React e formulários | Reproduza um erro no campo de título. | Explain controlled inputs. |
| 225 | NestJS e DI | Troque o repositório por um substituto no teste. Vídeos com início e parada em Teoria e resumo A4. | Explain dependency injection. |
| 226 | Spring e DI | Trace controller, serviço e repositório. | Compare dependency injection across stacks. |
| 227 | REST e erros | Teste os status de sucesso e entrada inválida. | Justify one HTTP status. |
| 228 | Migrations | Adicione uma coluna preservando os dados. | Explain how you preserved existing data. |
| 229 | Autonomia em TS | Mude uma regra do TicketAtlas e rode um teste. | Describe a change you made independently. |
| 230 | Autonomia em Java | Mude uma regra de conta e teste a rejeição. | Explain which rule the test protects. |
## Dias 231–236 · Actions antes de Jenkins

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 231 | CI mínimo | Execute lint tipos testes e build no GitHub Actions. | Explain the topic "CI mínimo" with an example and one failure. |
| 232 | Lockfile e cache | Prove que cache não mascara instalação quebrada. | Explain the topic "Lockfile e cache" with an example and one failure. |
| 233 | Teste bloqueante | Quebre teste em branch de laboratório e observe o estágio falhar. | Explain the topic "Teste bloqueante" with an example and one failure. |
| 234 | Artefato por commit | Produza imagem identificada pelo commit e preserve build. | Explain the topic "Artefato por commit" with an example and one failure. |
| 235 | Permissões CI | Documente credenciais mínimas de cada job sem expor valor. | Explain the topic "Permissões CI" with an example and one failure. |
| 236 | Smoke e rollback | Teste entrega local e restaure imagem anterior após falha simulada. | Explain the topic "Smoke e rollback" with an example and one failure. |
## Dias 237–251 · Jenkins, Docker e operação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 237 | CI e CD | Desenhe commit, testes, imagem e entrega. | Distinguish integration from delivery. |
| 238 | Jenkins local | Inicie o ambiente e rode um job simples. | Describe your local setup. |
| 239 | Jenkinsfile declarativo | Escreva checkout e uma etapa de checagem. | Explain pipeline stages. |
| 240 | Jenkins e Maven | Execute os testes do LedgerFlow no pipeline. | Walk through the Maven stage. |
| 241 | Falha no pipeline | Quebre um teste local e confirme o bloqueio. | Explain why the next stage stopped. |
| 242 | Relatórios JUnit | Localize um teste que falhou pelo relatório. | Describe how you found a failure. |
| 243 | Imagem Docker | Identifique a imagem pelo commit validado. Vídeos com início e parada em Teoria e resumo A4. | Explain how to identify an image. |
| 244 | Credenciais | Identifique quais etapas precisam de credenciais e revise os logs. | Describe how credentials are handled. |
| 245 | Homologação local | Suba a imagem validada e rode um smoke test. Vídeos com início e parada em Teoria e resumo A4. | Describe your smoke test. |
| 246 | Rollback | Volte à imagem anterior e confira a saúde. | Walk through your rollback. |
| 247 | Redis: caso de uso | Escolha uma consulta e meça a linha de base. | Explain when a cache helps. |
| 248 | Redis: TTL | Confira a leitura antes e depois da expiração. | Describe cache expiration. |
| 249 | Redis: invalidação | Atualize o dado na origem e teste o cache. | Explain how stale data appears. |
| 250 | Telemetria | Correlacione uma requisição com o log e a latência. | Summarize a latency observation. |
| 251 | Revisão de entrega | Demonstre pipeline, falha e recuperação. | Give a release update. |
## Dias 252–266 · Automação e RAG em TypeScript e Java

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 252 | IA em TS: contrato | Defina o formato do resumo e exemplos inválidos. Vídeos com início e parada em Teoria e resumo A4. | Explain structured output. |
| 253 | Job Node | Selecione chamados atrasados e teste o limite. | Explain the overdue rule. |
| 254 | Job Node com IA | Valide o resumo gerado com dados sintéticos. Vídeos com início e parada em Teoria e resumo A4. | Describe how you validate a summary. |
| 255 | Job Node: falhas | Simule timeout e reexecução sem aviso duplicado. | Explain what happens after a timeout. |
| 256 | RAG em TS: avaliação | Separe perguntas com fonte conhecida e sem cobertura. | Describe your evaluation set. |
| 257 | RAG em TS: busca textual | Compare os trechos encontrados com a fonte esperada. | Explain why a source is relevant. |
| 258 | RAG em TS: embeddings | Compare busca vetorial e textual numa mesma pergunta. | Compare keyword and vector search. |
| 259 | RAG em TS: citações | Teste fonte correta, citação inválida e ausência de evidência. | Explain when to abstain. |
| 260 | Spring AI: cliente | Valide a saída estruturada de uma chamada pequena. | Describe how you validate model output. |
| 261 | Spring AI: teste | Simule resposta inválida e timeout. | Explain why you use a fake provider. |
| 262 | Spring AI: ingestão | Carregue os mesmos guias e preserve os metadados. | Explain how you track sources. |
| 263 | Spring AI: pgvector | Recupere trechos com embeddings para uma pergunta. | Walk through retrieval in Java. |
| 264 | Comparação de RAG | Compare fontes, abstenção e latência nas duas stacks. | Compare one result from each stack. |
| 265 | Job Spring: reconciliação | Calcule totais sintéticos e teste um desvio. | Explain how you reconcile totals. |
| 266 | Job Spring com IA | Redija um resumo a partir dos totais e teste fallback. | Describe what happens when the model fails. |
## Dias 267–281 · Integração corporativa opcional

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 267 | Escopo da integração | Escolha MuleSoft/Salesforce ou um CRM simulado com os mesmos critérios. | Explain which integration you chose. |
| 268 | Salesforce: Case e campos | Configure ou modele os campos e o acesso de um Case. | Describe what a Case represents. |
| 269 | Apex opcional: SOQL | Consulte Cases de teste. No caminho simulado, teste um filtro equivalente. | Compare SOQL with a familiar query. |
| 270 | Apex opcional: DML | Pratique uma gravação e um teste isolado ou valide a gravação no simulador. | Explain how you test record updates. |
| 271 | Anypoint Studio | Abra um fluxo HTTP mínimo ou execute o adaptador local. | Describe what the integration accepts. |
| 272 | API-led: fronteiras | Desenhe TicketAtlas, integração e CRM e indique quem controla cada contrato. | Explain who owns each contract. |
| 273 | DataWeave | Mapeie os dados de um chamado para o Case ou teste o mapeamento local. | Describe one transformation. |
| 274 | Conector Salesforce | Envie um payload de teste e registre o ID externo. | Walk through a successful sync. |
| 275 | Tratamento de erros | Separe entrada inválida de indisponibilidade e teste a recuperação. | Explain which failure should be retried. |
| 276 | React: estado da sincronização | Mostre pendente, sincronizado e erro. | Describe the sync states. |
| 277 | Identidade externa | Reenvie o mesmo chamado e confirme um único Case. | Explain how you prevent duplicates. |
| 278 | Reconciliação | Recupere um chamado pendente depois de uma falha simulada. | Narrate a failed sync and recovery. |
| 279 | Teste de contrato | Verifique o contrato com um substituto local. | Explain what the contract test proves. |
| 280 | Apex opcional: triggers | Explore um trigger isolado ou teste uma regra de atualização no simulador. | Explain when a trigger would be useful. |
| 281 | Demo da integração | Grave a criação, a falha e a recuperação usando dados sintéticos. | Present the integration in one minute. |
## Dias 282–291 · Arquitetura, qualidade e recuperação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 282 | Fronteiras | Desenhe os sistemas e dependências externas. | Explain the boundaries in your diagram. |
| 283 | ADR | Registre uma decisão com alternativa e custo. | Defend one trade-off. |
| 284 | Autorização | Adicione um teste de acesso negado. | Explain how you verify authorization. |
| 285 | Concorrência | Repita uma corrida e inspecione o estado persistido. | Explain what can go wrong under concurrency. |
| 286 | Acessibilidade web | Use teclado no formulário e corrija um problema. | Describe the accessibility fix. |
| 287 | Revisão de CI | Compare o pipeline com um teste quebrado e corrigido. | Compare the two build results. |
| 288 | Avaliação de IA | Compare respostas com e sem recuperação e anote uma falha. | Explain one evaluation limitation. |
| 289 | Reexecução de jobs | Rode um job duas vezes e confira efeitos e logs. | Explain why retries are safe. |
| 290 | Carga local | Meça latência com um volume pequeno e registre o cenário. | Report a measurement with context. |
| 291 | Recuperação | Restaure dados sintéticos e valide a consulta. | Walk through a recovery check. |
## Dias 292–306 · Portfólio e autonomia

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 292 | README TicketAtlas | Revise contrato, diagrama e comandos em inglês. | Pitch TicketAtlas to a recruiter. |
| 293 | README LedgerFlow | Documente invariantes, concorrência e Jenkins. | Pitch LedgerFlow to a backend engineer. |
| 294 | README integração | Descreva o que foi testado no simulador e no ambiente de prática. | Describe what the integration demo proves. |
| 295 | LinkedIn | Esboce um post sobre falha e recuperação. | Deliver a short project update. |
| 296 | Entrevista JS/TS | Resolva uma mudança de tipos e explique a execução. | Explain your TypeScript solution. |
| 297 | Entrevista Java | Depure uma operação de persistência. | Answer a follow-up about transactions. |
| 298 | Entrevista SQL | Escreva um join e explique o plano. | Justify your join choice. |
| 299 | System design | Desenhe uma evolução e defenda um limite de serviço. | Describe how you would handle higher load. |
| 300 | Autonomia TicketAtlas | Implemente uma mudança do requisito ao teste. | Summarize what you did independently. |
| 301 | Autonomia LedgerFlow | Mude uma regra e demonstre consistência. | Explain how you proved the rule works. |
| 302 | Revisão de PR | Encontre um problema reproduzível em cada projeto. | Give specific code review feedback. |
| 303 | Demonstração técnica | Mostre um fluxo web e uma transferência em cinco minutos. | Give a five-minute technical demo. |
| 304 | Retrospectiva | Liste três evidências e duas lacunas da matriz. | Explain which skills you need to deepen. |
| 305 | Repetição sem ajuda | Refaça uma mudança curta que antes exigiu dica. | Compare your first and second attempts. |
| 306 | Próximo ciclo | Escolha duas competências e um marco para comprovar cada uma. | Summarize your next priorities. |
## Dias 307–313 · Arquitetura modular

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 307 | Requisitos incompletos | Escreva dois exemplos de aceite para requisito ambíguo. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 308 | Mapa de módulos | Desenhe dependências de chamados e usuários e identifique ciclo. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 309 | OpenAPI | Documente endpoint com sucesso e erro e confira resposta real. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 310 | Ownership | Teste alteração de chamado por outro usuário e preserve acesso negado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 311 | Limite transacional | Identifique writes que precisam de commit conjunto e simule falha. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 312 | Revisão das APIs | Execute criação consulta e atualização com contrato verificado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 313 | ADR de modularidade | Registre alternativa de modularização e consequência observada. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 314–320 · Sessões e senhas

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 314 | Hash com biblioteca | Use hash de biblioteca e prove que senha não aparece em log. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 315 | Cookies seguros | Inspecione HttpOnly SameSite e Secure nos ambientes adequados. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 316 | Login e logout | Teste login válido inválido e logout. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 317 | Revogação de sessão | Invalide sessão e prove que cookie antigo não autentica. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 318 | Auditoria de identidade | Registre evento de login sem gravar senha ou token. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 319 | Teste de sessão | Teste sessão expirada e acesso sem cookie. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 320 | Defesa do modelo | Explique sessão versus token usando o fluxo observado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 321–327 · Tokens e autorização

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 321 | Access e refresh tokens | Inspecione claims e limite a finalidade do refresh token. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 322 | Rotação e revogação | Reutilize refresh revogado e prove recusa. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 323 | RBAC | Teste duas roles no mesmo endpoint. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 324 | ABAC | Teste condição de acesso por atributo do recurso. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 325 | Ownership de chamados | Troque o ID por um chamado de outro dono e prove recusa. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 326 | Isolamento entre tenants | Consulte recurso de outro tenant e confira isolamento. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 327 | Comparação sessão e token | Compare expiração revogação e armazenamento de sessão e token. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 328–334 · Better Auth

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 328 | Compatibilidade NestJS | Verifique documentação e compatibilidade antes de fixar adaptador. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 329 | Sessões | Implemente sessão de sandbox e teste expiração. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 330 | Login social em sandbox | Use login social de sandbox ou documente substituto local. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 331 | Gerenciamento de contas | Teste vínculo de contas e impeça associar identidade alheia. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 332 | Guards e políticas | Compare sessão integrada com implementação local. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 333 | Teste comparativo | Teste login logout e autorização com o adaptador. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 334 | ADR de autenticação | Registre vantagens limites e migração da integração. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 335–341 · Spring Security local

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 335 | Hash e usuário local | Configure endpoint público e autenticado com teste. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 336 | Filter chain | Use hash e teste credencial inválida. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 337 | Permissões de conta | Verifique permissões de duas roles sem alterar regra financeira. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 338 | Isolamento de tenant | Teste token expirado e assinatura inválida. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 339 | Auditoria | Trace filtro até controller sem misturar domínio e segurança. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 340 | Teste integrado com PostgreSQL | Prove que uma conta não pode transferir saldo de outra. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 341 | Defesa da política | Compare os testes de segurança Spring e Nest. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 342–348 · Keycloak e OIDC

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 342 | Realm e clientes | Suba IdP sandbox e crie client explícito. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 343 | SSO local | Complete login e diferencie access token de ID token. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 344 | Resource Server e JWKS | Configure resource server e valide issuer audience assinatura. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 345 | Issuer e audience | Negue token de audience incorreta. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 346 | Roles e scopes | Teste roles e scopes no recurso protegido. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 347 | Teste de audiência incorreta | Simule IdP indisponível e registre comportamento. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 348 | Comparação Auth0 e Entra ID | Documente responsabilidades do IdP e Spring Security. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 349–355 · Identidade distribuída

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 349 | Client Credentials | Desenhe usuário serviço e token em cada fronteira. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 350 | Identidade de máquina | Obtenha credencial de serviço por client credentials. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 351 | Usuário versus serviço | Negue audiência e scope incorretos no consumidor. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 352 | Delegação e audiência | Compare credencial própria e delegação sem reutilização indevida. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 353 | Token exchange conceitual | Teste expiração e falha de credencial. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 354 | Teste por serviço | Correlacione identidade e trace sem registrar token. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 355 | Defesa da confiança | Registre limites e trate token exchange como aprofundamento. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 356–362 · Microsserviços

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 356 | Critério de extração | Registre requisito que justifica extrair consumidor. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 357 | Contrato Spring e NestJS | Defina contrato e ownership dos dados. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 358 | Propriedade de dados | Suba dois processos com dependências explícitas. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 359 | Compose e Keycloak | Simule falha de rede entre serviços. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 360 | REST versionado | Use estado recuperável sem transação distribuída implícita. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 361 | Fluxo integrado local | Teste chamada e acesso negado de ponta a ponta. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 362 | ADR versus monólito | Compare custo operacional com monólito modular. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 363–369 · REST e gRPC

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 363 | Contrato HTTP | Documente request response e erros REST. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 364 | Protocol Buffers | Crie protótipo protobuf da mesma operação. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 365 | Compatibilidade de schema | Teste compatibilidade ao acrescentar campo opcional. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 366 | Deadline e cancelamento | Propague deadline e teste serviço lento. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 367 | Comparação de erros | Teste cancelamento sem efeito inesperado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 368 | Protótipo gRPC | Compare payload contrato latência e ferramentas. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 369 | Justificativa da escolha | Registre escolha de protocolo com evidências. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 370–376 · Resiliência

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 370 | Timeout | Configure timeout menor que espera do cliente. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 371 | Retries limitados | Teste retry em falha transitória e operação idempotente. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 372 | Circuit breaker | Adicione backoff jitter e conte tentativas. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 373 | Logs correlacionados | Abra circuito e teste recuperação da dependência. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 374 | Propagação de contexto | Limite concorrência para proteger pool. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 375 | Falha parcial local | Simule falhas e verifique degradação. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 376 | Relato do incidente | Documente um caso em que retry piora indisponibilidade. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 377–383 · Mensageria

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 377 | Kafka e ordenação | Publique evento com ID e schema versionado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 378 | RabbitMQ e confirmação | Confirme mensagem apenas após persistir efeito. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 379 | Escolha de broker | Reentregue mesmo evento e prove efeito único. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 380 | Outbox | Falhe consumidor e observe retry e DLQ. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 381 | Inbox e deduplicação | Grave alteração e outbox na mesma transação. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 382 | Teste de evento duplicado | Teste consumidor antigo com campo novo. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 383 | Consistência eventual | Compare RabbitMQ e Kafka para o requisito. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 384–390 · Observabilidade distribuída

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 384 | Contrato de evento | Gere correlation ID e mantenha entre serviços. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 385 | Teste com broker | Emita logs estruturados sem segredos. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 386 | Logs estruturados | Propague trace e localize dependência lenta. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 387 | Métricas de falha | Meça erro latência e saturação com cenário conhecido. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 388 | Trace OpenTelemetry | Configure alerta de sintoma acionável. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 389 | Falha atravessando os serviços | Investigue falha usando logs métricas e trace. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 390 | Avaliação de trimestre | Registre hipótese evidência correção e reteste. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 391–397 · Entrega contínua

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 391 | Compose reproduzível | Execute lint tipos testes e build antes da imagem. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 392 | GitHub Actions | Publique imagem por commit e registre artefato. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 393 | Relatórios de testes | Configure sandbox com secrets mínimos. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 394 | Identidade de deploy | Execute smoke e interrompa promoção quando falhar. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 395 | Imagem por commit | Restaure imagem anterior e confira comportamento. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 396 | Deploy de sandbox e smoke | Compare pipeline Actions e Jenkins. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 397 | Revisão de custo | Documente comandos de recuperação e suas evidências. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 398–404 · Operação GCP

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 398 | Cloud Run | Desenhe rede identidade e recursos do deploy. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 399 | PostgreSQL e migrations | Configure banco e migration com dados sintéticos. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 400 | Métricas e traces | Use identidade com permissões mínimas. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 401 | Alerta | Publique container com configuração externa. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 402 | Backup | Provoque erro e siga log até trace. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 403 | Rollback e restauração | Faça rollback e valide restore em banco separado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 404 | Postmortem | Registre custos recursos ativos e pendências externas. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 405–411 · IaC depois de deploy manual

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 405 | Mapa GCP | Desenhe recursos do deploy dependências e permissões. | Explain the topic "Mapa GCP" with an example and one failure. |
| 406 | Terraform plan | Modele recurso de sandbox e explique plano e state. | Explain the topic "Terraform plan" with an example and one failure. |
| 407 | Variáveis IaC | Parametrize ambiente mantendo segredo fora do Git. | Explain the topic "Variáveis IaC" with an example and one failure. |
| 408 | Apply verificado | Aplique em sandbox permitido ou valide localmente e registre pendência externa. | Explain the topic "Apply verificado" with an example and one failure. |
| 409 | Drift | Compare recurso esperado e observado e planeje correção revisável. | Explain the topic "Drift" with an example and one failure. |
| 410 | IAM e custo | Revise menor privilégio orçamento e remoção de recursos de sandbox. | Explain the topic "IAM e custo" with an example and one failure. |
| 411 | Variação Terraform | Reproduza outra parte pequena do ambiente e documente limites e recuperação. | Explain the topic "Variação Terraform" with an example and one failure. |
## Dias 412–418 · Python aplicado

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 412 | Ambiente virtual | Leia CSV sintético em ambiente isolado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 413 | Leitura de CSV | Valide campos e relate linha inválida. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 414 | Transformação de dados | Transforme documentos em registros com metadados. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 415 | HTTP e timeout | Teste HTTP com timeout em servidor local. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 416 | Teste com fixtures | Gere relatório determinístico usando fixtures. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 417 | Processamento de guias | Compare Node e Python com mesmos dados. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 418 | Comparação com Node | Crie variação e explique tratamento de erro. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 419–425 · Integração direta com LLM

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 419 | Contrato de resumo | Defina saída de resumo e exemplos inválidos. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 420 | API sem framework | Chame API pelo backend sem expor segredo. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 421 | Saída estruturada | Valide JSON por schema antes de usar. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 422 | Validação e fallback | Simule provedor lento e aplique timeout. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 423 | Streaming e cancelamento | Teste streaming interrompido e fallback. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 424 | Teste com provedor simulado | Versione prompt e execute casos fixos. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 425 | Revisão de custo | Compare qualidade custo e latência com baseline. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 426–432 · RAG com acesso

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 426 | Documentos com escopos | Prepare documento com ID versão e permissão. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 427 | Filtro de acesso | Divida texto preservando metadados. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 428 | Citações verificáveis | Compare busca textual e vetorial para mesmas perguntas. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 429 | Abstenção | Filtre acesso antes de entregar contexto. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 430 | Perguntas de regressão | Confira que trechos citados sustentam resposta. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 431 | Teste entre tenants | Pergunte algo fora dos guias e exija abstenção. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 432 | Comparação TS e Java | Remova documento e prove que deixou de ser recuperado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 433–439 · Evals e LLMOps

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 433 | Dataset de referência | Registre perguntas respostas esperadas e fontes. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 434 | Relevância e fonte | Meça fidelidade recusa e falhas de recuperação. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 435 | Respostas sem evidência | Compare prompt novo com baseline. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 436 | Custo e latência | Use juiz LLM e revise amostra manualmente. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 437 | Versão de prompt e modelo | Registre tokens custo e latência sem PII. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 438 | Regressão de versão | Execute regressão no CI com provedor simulado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 439 | Limitações | Explique melhora piora e limite da avaliação. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 440–446 · Ferramentas e MCP

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 440 | Contrato de leitura | Defina schema de consulta somente leitura. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 441 | Validação de argumentos | Valide argumentos antes de acessar banco. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 442 | Permissão no servidor | Exponha consulta em servidor MCP local. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 443 | MCP local | Teste cliente e recuse argumento inválido. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 444 | Erro e contexto | Adicione mudança de status com confirmação. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 445 | Teste de escopo | Teste autorização antes da ferramenta executar. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 446 | Limite de confiança | Prove que escrita sem aprovação não ocorre. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 447–453 · Agente controlado

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 447 | Workflow de triagem | Defina estados e condição de término. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 448 | Orçamento de etapas | Conecte consulta de guias e proposta de resposta. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 449 | Aprovação humana | Limite passos orçamento e teste parada. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 450 | Política de ferramentas | Separe contexto de sessão e memória persistida. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 451 | Auditoria | Exija aprovação antes de efeito no projeto. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 452 | Interrupção em sandbox | Simule ferramenta falha e observe recuperação. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 453 | Alternativa determinística | Grave execução e explique por que pode ou não agir. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 454–460 · Segurança de IA

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 454 | Origem e confiança | Teste instrução maliciosa do usuário. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one design decision from today and answer a follow-up. |
| 455 | Instruções de documentos como dados | Insira ataque em documento sintético recuperado. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one implementation choice from today and answer a follow-up. |
| 456 | Escopo de ferramentas | Recuse tool fora do escopo e argumento inválido. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one comparison from today and answer a follow-up. |
| 457 | Separação entre tenants | Teste acesso cruzado entre usuários. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one failure from today and answer a follow-up. |
| 458 | Fixtures defensivas | Remova segredos de logs e prompts. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one test from today and answer a follow-up. |
| 459 | Revisão de política | Limite consumo e teste estouro de cota. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one integration result from today and answer a follow-up. |
| 460 | Riscos | Registre ataque resultado correção e reteste. Use dados sintéticos no TicketAtlas/LedgerFlow e registre execução, erro e resultado. | Explain one lesson from today and answer a follow-up. |
## Dias 461–467 · Engenharia assistida por IA

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 461 | Especificação verificável | Especificação verificável — no laboratório Engenharia assistida por IA, Defina uma hipótese no projeto da semana e registre um critério verificável. Caso concreto: aplique especificação verificável a uma operação de chamado ou transferência; registre entrada, saída esperada, falha provocada e verificação por teste ou comando. | Explain one design decision from today and answer a follow-up. |
| 462 | Divisão em tarefas | Divisão em tarefas — no laboratório Engenharia assistida por IA, Prepare um caso pequeno com dados sintéticos e registre o resultado. Caso concreto: aplique divisão em tarefas a uma operação de chamado ou transferência; registre entrada, saída esperada, falha provocada e verificação por teste ou comando. | Explain one implementation choice from today and answer a follow-up. |
| 463 | Teste independente | Teste independente — no laboratório Engenharia assistida por IA, Compare o resultado com o contrato e guarde a evidência. Caso concreto: aplique teste independente a uma operação de chamado ou transferência; registre entrada, saída esperada, falha provocada e verificação por teste ou comando. | Explain one comparison from today and answer a follow-up. |
| 464 | Review de PR | Review de PR — no laboratório Engenharia assistida por IA, Verifique uma falha ou condição de fronteira em ambiente local. Caso concreto: aplique review de pr a uma operação de chamado ou transferência; registre entrada, saída esperada, falha provocada e verificação por teste ou comando. | Explain one failure from today and answer a follow-up. |
| 465 | Debug de regressão | Debug de regressão — no laboratório Engenharia assistida por IA, Revise os testes e anote uma limitação. Caso concreto: aplique debug de regressão a uma operação de chamado ou transferência; registre entrada, saída esperada, falha provocada e verificação por teste ou comando. | Explain one test from today and answer a follow-up. |
| 466 | Revisão defensiva de vulnerabilidades | Revisão defensiva de vulnerabilidades — no laboratório Engenharia assistida por IA, Demonstre o fluxo e registre teste, trace ou ADR. Caso concreto: aplique revisão defensiva de vulnerabilidades a uma operação de chamado ou transferência; registre entrada, saída esperada, falha provocada e verificação por teste ou comando. | Explain one integration result from today and answer a follow-up. |
| 467 | Defesa sem IA | Defesa sem IA — no laboratório Engenharia assistida por IA, Explique a decisão sem IA e selecione uma lacuna. Caso concreto: aplique defesa sem ia a uma operação de chamado ou transferência; registre entrada, saída esperada, falha provocada e verificação por teste ou comando. | Explain one lesson from today and answer a follow-up. |
## Dias 468–474 · Incidente e recuperação

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 468 | Sintomas e impacto | Defina sintoma e cenário de falha da API. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one design decision from today and answer a follow-up. |
| 469 | Métricas | Reproduza dependência lenta e registre primeira evidência. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one implementation choice from today and answer a follow-up. |
| 470 | Trace até o banco | Localize causa usando logs trace e métricas. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one comparison from today and answer a follow-up. |
| 471 | Recuperação do broker | Aplique mitigação e confira que não duplica efeito. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one failure from today and answer a follow-up. |
| 472 | Restore sintético | Restaure dados sintéticos em banco separado e compare. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one test from today and answer a follow-up. |
| 473 | Ensaio de incidente | Execute smoke e registre tempo de recuperação. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one integration result from today and answer a follow-up. |
| 474 | Postmortem | Escreva postmortem com causa correção e prevenção. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one lesson from today and answer a follow-up. |
## Dias 475–481 · Qualidade ponta a ponta

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 475 | Contrato HTTP | Escolha fluxo crítico da tela ao banco. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one design decision from today and answer a follow-up. |
| 476 | Autorização por recurso | Teste autorização negativa e acesso cruzado. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one implementation choice from today and answer a follow-up. |
| 477 | E2E React | Teste erro de validação e estado exibido na interface. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one comparison from today and answer a follow-up. |
| 478 | Transação concorrente | Reproduza disputa concorrente e verifique invariante. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one failure from today and answer a follow-up. |
| 479 | Smoke test | Faça deploy de sandbox com smoke. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one test from today and answer a follow-up. |
| 480 | Regressão de RAG | Rode suíte E2E e investigue falha sem mascarar o erro. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one integration result from today and answer a follow-up. |
| 481 | Organização de evidências | Faça variação própria e explique fronteiras dos testes. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one lesson from today and answer a follow-up. |
## Dias 482–488 · Portfólio

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 482 | README TicketAtlas | Descreva problema e como executar TicketAtlas. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one design decision from today and answer a follow-up. |
| 483 | ADR LedgerFlow | Documente transação concorrência e restore do LedgerFlow. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one implementation choice from today and answer a follow-up. |
| 484 | Demo de recuperação | Atualize diagrama e ADR com alternativa rejeitada. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one comparison from today and answer a follow-up. |
| 485 | Entrevista SQL | Grave demo do caminho feliz e de uma falha recuperada. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one failure from today and answer a follow-up. |
| 486 | System design | Registre medição com ambiente carga e limites. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one test from today and answer a follow-up. |
| 487 | Demonstração dos projetos | Prepare post técnico com resultado verificável. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one integration result from today and answer a follow-up. |
| 488 | Feedback em inglês | Peça revisão de README e corrija instrução não reproduzível. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one lesson from today and answer a follow-up. |
## Dias 489–495 · Avaliação anual

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 489 | Variação TypeScript | Faça mudança curta em TS sem copiar. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one design decision from today and answer a follow-up. |
| 490 | Variação Java | Implemente regra Java e explique teste. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one implementation choice from today and answer a follow-up. |
| 491 | Debug sem IA | Escreva consulta SQL e leia plano. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one comparison from today and answer a follow-up. |
| 492 | Review de PR | Investigue falha usando apenas sintomas. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one failure from today and answer a follow-up. |
| 493 | Trade-offs | Defenda design com custo e risco. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one test from today and answer a follow-up. |
| 494 | Demo integrada | Apresente projeto em inglês e responda pergunta. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one integration result from today and answer a follow-up. |
| 495 | Retrospectiva | Registre evidências lacunas e revisão agendada. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain one lesson from today and answer a follow-up. |
## Dias 496–498 · Próximo ciclo

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 496 | Autonomia | Selecione lacuna concreta a partir das evidências. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Explain what you can now do independently. |
| 497 | Transferência | Defina entrega e critério de aceite do aprofundamento. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Present one trade-off and one open question. |
| 498 | Fechamento | Faça retrospectiva e escolha uma hipótese verificável. Preserve comandos, teste ou gravação e anote limite e próximo passo. | Summarize your progress and next goal. |
## Dias 499–505 · Performance e profiling

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 499 | Performance e profiling: baseline, heap e GC | No capstone LedgerFlow/TicketAtlas, registre cenário e baseline, investigando baseline, heap e GC. Preserve comandos, resultados e limites do ensaio. | Present evidence about Performance e profiling and explain one trade-off. |
| 500 | Performance e profiling: load stress spike soak, leaks | No capstone LedgerFlow/TicketAtlas, execute experimento pequeno com métricas, investigando load stress spike soak, leaks. Preserve comandos, resultados e limites do ensaio. | Present evidence about Performance e profiling and explain one trade-off. |
| 501 | Performance e profiling: k6, flamegraph | No capstone LedgerFlow/TicketAtlas, injete falha local e observe impacto, investigando k6, flamegraph. Preserve comandos, resultados e limites do ensaio. | Present evidence about Performance e profiling and explain one trade-off. |
| 502 | Performance e profiling: throughput, event loop lag | No capstone LedgerFlow/TicketAtlas, isole causa com hipóteses e medições, investigando throughput, event loop lag. Preserve comandos, resultados e limites do ensaio. | Present evidence about Performance e profiling and explain one trade-off. |
| 503 | Performance e profiling: percentis, backpressure | No capstone LedgerFlow/TicketAtlas, aplique mitigação e teste recuperação, investigando percentis, backpressure. Preserve comandos, resultados e limites do ensaio. | Present evidence about Performance e profiling and explain one trade-off. |
| 504 | Performance e profiling: CPU memória pool, comparação antes/depois | No capstone LedgerFlow/TicketAtlas, compare antes e depois com o mesmo cenário, investigando CPU memória pool, comparação antes/depois. Preserve comandos, resultados e limites do ensaio. | Present evidence about Performance e profiling and explain one trade-off. |
| 505 | Performance e profiling: JVM e Node profiling | No capstone LedgerFlow/TicketAtlas, resolva variação própria e defenda a decisão, investigando JVM e Node profiling. Preserve comandos, resultados e limites do ensaio. | Present evidence about Performance e profiling and explain one trade-off. |
## Dias 506–512 · Confiabilidade capacidade e SRE

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 506 | Confiabilidade capacidade e SRE: capacity planning, retry storm | No capstone LedgerFlow/TicketAtlas, registre cenário e baseline, investigando capacity planning, retry storm. Preserve comandos, resultados e limites do ensaio. | Present evidence about Confiabilidade capacidade e SRE and explain one trade-off. |
| 507 | Confiabilidade capacidade e SRE: pools workers filas, SLI SLO SLA error budget | No capstone LedgerFlow/TicketAtlas, execute experimento pequeno com métricas, investigando pools workers filas, SLI SLO SLA error budget. Preserve comandos, resultados e limites do ensaio. | Present evidence about Confiabilidade capacidade e SRE and explain one trade-off. |
| 508 | Confiabilidade capacidade e SRE: autoscaling, alertas | No capstone LedgerFlow/TicketAtlas, injete falha local e observe impacto, investigando autoscaling, alertas. Preserve comandos, resultados e limites do ensaio. | Present evidence about Confiabilidade capacidade e SRE and explain one trade-off. |
| 509 | Confiabilidade capacidade e SRE: timeout budgets, runbook | No capstone LedgerFlow/TicketAtlas, isole causa com hipóteses e medições, investigando timeout budgets, runbook. Preserve comandos, resultados e limites do ensaio. | Present evidence about Confiabilidade capacidade e SRE and explain one trade-off. |
| 510 | Confiabilidade capacidade e SRE: jitter, postmortem | No capstone LedgerFlow/TicketAtlas, aplique mitigação e teste recuperação, investigando jitter, postmortem. Preserve comandos, resultados e limites do ensaio. | Present evidence about Confiabilidade capacidade e SRE and explain one trade-off. |
| 511 | Confiabilidade capacidade e SRE: circuit breaker bulkhead, chaos | No capstone LedgerFlow/TicketAtlas, compare antes e depois com o mesmo cenário, investigando circuit breaker bulkhead, chaos. Preserve comandos, resultados e limites do ensaio. | Present evidence about Confiabilidade capacidade e SRE and explain one trade-off. |
| 512 | Confiabilidade capacidade e SRE: shutdown degradação load shedding | No capstone LedgerFlow/TicketAtlas, resolva variação própria e defenda a decisão, investigando shutdown degradação load shedding. Preserve comandos, resultados e limites do ensaio. | Present evidence about Confiabilidade capacidade e SRE and explain one trade-off. |
## Dias 513–519 · Banco e mensageria avançados

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 513 | Banco e mensageria avançados: MVCC, replicação e lag | No capstone LedgerFlow/TicketAtlas, registre cenário e baseline, investigando MVCC, replicação e lag. Preserve comandos, resultados e limites do ensaio. | Present evidence about Banco e mensageria avançados and explain one trade-off. |
| 514 | Banco e mensageria avançados: contenção, pool | No capstone LedgerFlow/TicketAtlas, execute experimento pequeno com métricas, investigando contenção, pool. Preserve comandos, resultados e limites do ensaio. | Present evidence about Banco e mensageria avançados and explain one trade-off. |
| 515 | Banco e mensageria avançados: anomalias, PITR | No capstone LedgerFlow/TicketAtlas, injete falha local e observe impacto, investigando anomalias, PITR. Preserve comandos, resultados e limites do ensaio. | Present evidence about Banco e mensageria avançados and explain one trade-off. |
| 516 | Banco e mensageria avançados: deadlock, compatibilidade de eventos | No capstone LedgerFlow/TicketAtlas, isole causa com hipóteses e medições, investigando deadlock, compatibilidade de eventos. Preserve comandos, resultados e limites do ensaio. | Present evidence about Banco e mensageria avançados and explain one trade-off. |
| 517 | Banco e mensageria avançados: índices parciais covering, replay | No capstone LedgerFlow/TicketAtlas, aplique mitigação e teste recuperação, investigando índices parciais covering, replay. Preserve comandos, resultados e limites do ensaio. | Present evidence about Banco e mensageria avançados and explain one trade-off. |
| 518 | Banco e mensageria avançados: vacuum bloat, concorrência de consumers | No capstone LedgerFlow/TicketAtlas, compare antes e depois com o mesmo cenário, investigando vacuum bloat, concorrência de consumers. Preserve comandos, resultados e limites do ensaio. | Present evidence about Banco e mensageria avançados and explain one trade-off. |
| 519 | Banco e mensageria avançados: partições | No capstone LedgerFlow/TicketAtlas, resolva variação própria e defenda a decisão, investigando partições. Preserve comandos, resultados e limites do ensaio. | Present evidence about Banco e mensageria avançados and explain one trade-off. |
## Dias 520–526 · Segurança e entrega avançadas

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 520 | Segurança e entrega avançadas: STRIDE, webhooks assinados, rollback roll-forward | No capstone LedgerFlow/TicketAtlas, registre cenário e baseline, investigando STRIDE, webhooks assinados, rollback roll-forward. Preserve comandos, resultados e limites do ensaio. | Present evidence about Segurança e entrega avançadas and explain one trade-off. |
| 521 | Segurança e entrega avançadas: abuse cases, replay | No capstone LedgerFlow/TicketAtlas, execute experimento pequeno com métricas, investigando abuse cases, replay. Preserve comandos, resultados e limites do ensaio. | Present evidence about Segurança e entrega avançadas and explain one trade-off. |
| 522 | Segurança e entrega avançadas: tenant escape, versionamento | No capstone LedgerFlow/TicketAtlas, injete falha local e observe impacto, investigando tenant escape, versionamento. Preserve comandos, resultados e limites do ensaio. | Present evidence about Segurança e entrega avançadas and explain one trade-off. |
| 523 | Segurança e entrega avançadas: rotação KMS IAM, contratos | No capstone LedgerFlow/TicketAtlas, isole causa com hipóteses e medições, investigando rotação KMS IAM, contratos. Preserve comandos, resultados e limites do ensaio. | Present evidence about Segurança e entrega avançadas and explain one trade-off. |
| 524 | Segurança e entrega avançadas: supply chain, rolling blue-green canary | No capstone LedgerFlow/TicketAtlas, aplique mitigação e teste recuperação, investigando supply chain, rolling blue-green canary. Preserve comandos, resultados e limites do ensaio. | Present evidence about Segurança e entrega avançadas and explain one trade-off. |
| 525 | Segurança e entrega avançadas: SAST DAST scanning, flags | No capstone LedgerFlow/TicketAtlas, compare antes e depois com o mesmo cenário, investigando SAST DAST scanning, flags. Preserve comandos, resultados e limites do ensaio. | Present evidence about Segurança e entrega avançadas and explain one trade-off. |
| 526 | Segurança e entrega avançadas: SBOM, expand-contract | No capstone LedgerFlow/TicketAtlas, resolva variação própria e defenda a decisão, investigando SBOM, expand-contract. Preserve comandos, resultados e limites do ensaio. | Present evidence about Segurança e entrega avançadas and explain one trade-off. |
## Dias 527–533 · Recuperação FinOps e system design

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 527 | Recuperação FinOps e system design: RTO RPO, performance versus custo | No capstone LedgerFlow/TicketAtlas, registre cenário e baseline, investigando RTO RPO, performance versus custo. Preserve comandos, resultados e limites do ensaio. | Present evidence about Recuperação FinOps e system design and explain one trade-off. |
| 528 | Recuperação FinOps e system design: backup e restore, design notificações webhooks jobs busca SaaS | No capstone LedgerFlow/TicketAtlas, execute experimento pequeno com métricas, investigando backup e restore, design notificações webhooks jobs busca SaaS. Preserve comandos, resultados e limites do ensaio. | Present evidence about Recuperação FinOps e system design and explain one trade-off. |
| 529 | Recuperação FinOps e system design: corrupção, escala e gargalos | No capstone LedgerFlow/TicketAtlas, injete falha local e observe impacto, investigando corrupção, escala e gargalos. Preserve comandos, resultados e limites do ensaio. | Present evidence about Recuperação FinOps e system design and explain one trade-off. |
| 530 | Recuperação FinOps e system design: falha regional, RFCs | No capstone LedgerFlow/TicketAtlas, isole causa com hipóteses e medições, investigando falha regional, RFCs. Preserve comandos, resultados e limites do ensaio. | Present evidence about Recuperação FinOps e system design and explain one trade-off. |
| 531 | Recuperação FinOps e system design: custo por requisição | No capstone LedgerFlow/TicketAtlas, aplique mitigação e teste recuperação, investigando custo por requisição. Preserve comandos, resultados e limites do ensaio. | Present evidence about Recuperação FinOps e system design and explain one trade-off. |
| 532 | Recuperação FinOps e system design: egress e logs | No capstone LedgerFlow/TicketAtlas, compare antes e depois com o mesmo cenário, investigando egress e logs. Preserve comandos, resultados e limites do ensaio. | Present evidence about Recuperação FinOps e system design and explain one trade-off. |
| 533 | Recuperação FinOps e system design: anomalias de custo | No capstone LedgerFlow/TicketAtlas, resolva variação própria e defenda a decisão, investigando anomalias de custo. Preserve comandos, resultados e limites do ensaio. | Present evidence about Recuperação FinOps e system design and explain one trade-off. |
## Dias 534–540 · Colaboração e liderança

| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |
|---|---|---|---|
| 534 | Colaboração e liderança: decompor iniciativas, comunicação não técnica | No capstone LedgerFlow/TicketAtlas, registre cenário e baseline, investigando decompor iniciativas, comunicação não técnica. Preserve comandos, resultados e limites do ensaio. | Present evidence about Colaboração e liderança and explain one trade-off. |
| 535 | Colaboração e liderança: estimativa e incerteza, mentoria | No capstone LedgerFlow/TicketAtlas, execute experimento pequeno com métricas, investigando estimativa e incerteza, mentoria. Preserve comandos, resultados e limites do ensaio. | Present evidence about Colaboração e liderança and explain one trade-off. |
| 536 | Colaboração e liderança: riscos, incidentes | No capstone LedgerFlow/TicketAtlas, injete falha local e observe impacto, investigando riscos, incidentes. Preserve comandos, resultados e limites do ensaio. | Present evidence about Colaboração e liderança and explain one trade-off. |
| 537 | Colaboração e liderança: negociar escopo, decisões incompletas | No capstone LedgerFlow/TicketAtlas, isole causa com hipóteses e medições, investigando negociar escopo, decisões incompletas. Preserve comandos, resultados e limites do ensaio. | Present evidence about Colaboração e liderança and explain one trade-off. |
| 538 | Colaboração e liderança: dívida técnica | No capstone LedgerFlow/TicketAtlas, aplique mitigação e teste recuperação, investigando dívida técnica. Preserve comandos, resultados e limites do ensaio. | Present evidence about Colaboração e liderança and explain one trade-off. |
| 539 | Colaboração e liderança: propostas RFC | No capstone LedgerFlow/TicketAtlas, compare antes e depois com o mesmo cenário, investigando propostas RFC. Preserve comandos, resultados e limites do ensaio. | Present evidence about Colaboração e liderança and explain one trade-off. |
| 540 | Colaboração e liderança: review e severidade | No capstone LedgerFlow/TicketAtlas, resolva variação própria e defenda a decisão, investigando review e severidade. Preserve comandos, resultados e limites do ensaio. | Present evidence about Colaboração e liderança and explain one trade-off. |

## Extensões opcionais — sequência por escolha

Não entram no denominador dos dias principais. Planeje a carga antes de ativar uma extensão.

### Next.js

| Sessão | Assunto | Prática e evidência |
|---|---|---|
| 1 | renderização e rotas | Implemente um recorte de renderização e rotas no laboratório Next.js; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 2 | dados e cache | Implemente um recorte de dados e cache no laboratório Next.js; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 3 | autenticação | Implemente um recorte de autenticação no laboratório Next.js; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 4 | variação de página | Implemente um recorte de variação de página no laboratório Next.js; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |

### Angular

| Sessão | Assunto | Prática e evidência |
|---|---|---|
| 1 | componentes | Implemente um recorte de componentes no laboratório Angular; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 2 | DI e serviços | Implemente um recorte de DI e serviços no laboratório Angular; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 3 | formulários e HTTP | Implemente um recorte de formulários e HTTP no laboratório Angular; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 4 | variação de fluxo | Implemente um recorte de variação de fluxo no laboratório Angular; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |

### React Native

| Sessão | Assunto | Prática e evidência |
|---|---|---|
| 1 | layout | Implemente um recorte de layout no laboratório React Native; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 2 | navegação | Implemente um recorte de navegação no laboratório React Native; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 3 | API e armazenamento | Implemente um recorte de API e armazenamento no laboratório React Native; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 4 | variação mobile | Implemente um recorte de variação mobile no laboratório React Native; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |

### SAP

| Sessão | Assunto | Prática e evidência |
|---|---|---|
| 1 | ERP e processos | Implemente um recorte de ERP e processos no laboratório SAP; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 2 | ambiente de prática | Implemente um recorte de ambiente de prática no laboratório SAP; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 3 | integração | Implemente um recorte de integração no laboratório SAP; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 4 | demo e limites | Implemente um recorte de demo e limites no laboratório SAP; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |

### Go

| Sessão | Assunto | Prática e evidência |
|---|---|---|
| 1 | linguagem | Implemente um recorte de linguagem no laboratório Go; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 2 | HTTP | Implemente um recorte de HTTP no laboratório Go; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 3 | dados | Implemente um recorte de dados no laboratório Go; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 4 | segurança | Implemente um recorte de segurança no laboratório Go; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 5 | testes | Implemente um recorte de testes no laboratório Go; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 6 | concorrência e filas | Implemente um recorte de concorrência e filas no laboratório Go; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 7 | operação | Implemente um recorte de operação no laboratório Go; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 8 | projeto comparativo | Implemente um recorte de projeto comparativo no laboratório Go; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |

### C# e .NET

| Sessão | Assunto | Prática e evidência |
|---|---|---|
| 1 | linguagem | Implemente um recorte de linguagem no laboratório C# e .NET; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 2 | ASP.NET Core | Implemente um recorte de ASP.NET Core no laboratório C# e .NET; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 3 | dados | Implemente um recorte de dados no laboratório C# e .NET; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 4 | segurança | Implemente um recorte de segurança no laboratório C# e .NET; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 5 | testes | Implemente um recorte de testes no laboratório C# e .NET; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 6 | jobs | Implemente um recorte de jobs no laboratório C# e .NET; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 7 | operação | Implemente um recorte de operação no laboratório C# e .NET; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 8 | projeto comparativo | Implemente um recorte de projeto comparativo no laboratório C# e .NET; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |

### Kubernetes

| Sessão | Assunto | Prática e evidência |
|---|---|---|
| 1 | pods deployments | Implemente um recorte de pods deployments no laboratório Kubernetes; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 2 | configuração e secrets | Implemente um recorte de configuração e secrets no laboratório Kubernetes; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 3 | service ingress | Implemente um recorte de service ingress no laboratório Kubernetes; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 4 | readiness recursos | Implemente um recorte de readiness recursos no laboratório Kubernetes; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 5 | diagnóstico rollback | Implemente um recorte de diagnóstico rollback no laboratório Kubernetes; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |

### IA especializada

| Sessão | Assunto | Prática e evidência |
|---|---|---|
| 1 | dataset baseline | Implemente um recorte de dataset baseline no laboratório IA especializada; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 2 | modelos locais | Implemente um recorte de modelos locais no laboratório IA especializada; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 3 | fine-tuning versus RAG | Implemente um recorte de fine-tuning versus RAG no laboratório IA especializada; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 4 | LoRA PEFT evals | Implemente um recorte de LoRA PEFT evals no laboratório IA especializada; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
| 5 | custo e decisão | Implemente um recorte de custo e decisão no laboratório IA especializada; teste sucesso e erro e compare com sua stack principal. Demo reproduzível, decisão e variação própria. |
