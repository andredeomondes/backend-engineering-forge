# Vídeos e projetos guiados na linha do Forge

Curadoria conferida em 2026-11-21 nas descrições dos vídeos originais e nos
repositórios dos autores. Os horários abaixo são limites de capítulos; cada
link abre no início do recorte. **Pare no horário da coluna “Parar em”**, antes
do próximo capítulo. A seleção e o encaixe por dia são decisões do Forge.

Os números são dias de estudo, não datas. A sequência de 540 dias e suas 1.157 h
permanece igual: use o vídeo no bloco de teoria, pause para programar e retome
no próximo encontro com o assunto. Um intervalo de várias horas é uma janela
de consulta para várias sessões, não uma meta diária. Assistir a todos os
recortes e terminar todos os clones exige tempo adicional ou prolongar o
calendário; isso é opcional. Não substitua o teste ou a entrega principal por
“terminei o vídeo”.

## Como praticar à mão

1. Leia o problema e desenhe entrada, estado e saída antes de assistir.
2. Assista 10–20 minutos e pause. Escreva o próximo passo sem copiar o vídeo.
3. Execute, depure e compare sua decisão com a do instrutor.
4. Faça a variação indicada na tabela e registre um teste ou uma demonstração.

Crie o laboratório em `labs/` quando for começar. Assets e interface pronta
podem apoiar o exercício, mas escreva a regra, o endpoint e o teste estudados.
Os três DevTiro constroem principalmente o backend; a interface React fornecida
não conta como prática sua de React. Esta página cataloga referências futuras;
não declara laboratórios concluídos nem fornece soluções de exercícios.

## Ordem dos projetos

- Dias 43–56: jogo e formulário com DOM, apoiados pelo JavaScript do SuperSimpleDev.
- Dias 62–66: componentes e estado; chatbot do curso como exercício de interface.
- Dias 95–112: **Task Tracker**, primeiro backend Spring guiado.
- Dia 147 e revisões: catálogo/carrinho do curso JS como laboratório opcional.
- Dias 164–173: **Blog Platform**, relações, autenticação e autorização.
- Dias 204–210: **app de filmes**, busca e estados de tela aplicados ao TicketAtlas.
- Dias 158, 160, 204, 207 e 209: **catálogo de vídeos**, para praticar layout, API, busca e rotas.
- Após estudar Next.js: **arquivos** como aprofundamento opcional, sem dia obrigatório.
- Dias 307–308 e 342–348: **Event Ticket Platform**, planejamento e depois Keycloak.

O ecommerce do curso React apoia rotas e integração nas etapas indicadas abaixo.
Não é necessário manter todos os clones como projetos paralelos de portfólio.
TicketAtlas e LedgerFlow continuam recebendo as aplicações e evidências.

## SuperSimpleDev — JavaScript

[Vídeo completo](https://www.youtube.com/watch?v=EerdGm-ehJQ) · [Material do autor](https://github.com/SuperSimpleDev/javascript-course)

| Dias | Assistir a partir de | Parar em | Foco | Prática sem copiar |
|---|---|---|---|---|
| 15 | [00:02:01](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=121s) | 01:07:32 | Revisão de valores, contas e texto | Revisar apenas se precisar; transformar dados de um chamado sem copiar. |
| 43, 44 | [01:07:32](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=4052s) | 01:51:06 | Revisão de HTML/CSS e console | Escrever estrutura e estilos do jogo; esta revisão não substitui as aulas da ponte. |
| 17, 19 | [01:51:06](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=6666s) | 05:25:46 | Revisão de variáveis, decisões, funções e objetos | Consultar só a lacuna encontrada nos exercícios; manter as unidades já concluídas. |
| 47, 48, 49 | [05:25:46](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=19546s) | 06:38:51 | Ler e atualizar a página | Mostrar a escolha do jogador e uma mensagem no DOM. |
| 50, 51, 52 | [06:38:51](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=23931s) | 07:42:28 | Integrar comportamento e aparência | Conectar rodada, placar e reinício usando a regra escrita por você. |
| 15, 18 | [07:42:28](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=27748s) | 09:28:26 | Revisão de listas e repetição | Filtrar e resumir chamados em memória antes de comparar com SQL. |
| 21, 53, 54 | [09:28:26](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=34106s) | 10:58:57 | Callbacks e eventos | Implementar eventos da lista; no dia 21 consultar apenas callbacks, retomando DOM na ponte. |
| 147 | [10:58:57](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=39537s) | 12:28:00 | Laboratório opcional do catálogo e carrinho | Construir manualmente uma lista de serviços; pode continuar nas revisões posteriores. |
| 23, 141 | [12:28:00](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=44880s) | 13:56:33 | Separar arquivos e responsabilidades | Extrair uma função do TicketAtlas para módulo próprio. |
| 154, 155, 156, 157 | [13:56:33](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=50193s) | 15:34:37 | Consultar integração de bibliotecas | Trocar uma biblioteca por uma função pequena e explicar a dependência. |
| 94, 144, 163 | [15:34:37](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=56077s) | 17:36:30 | Testar comportamento e regressões | Aplicar os conceitos com o test runner já usado pelo Forge; escrever um caso de erro seu. |
| 133, 134, 136, 140 | [17:36:30](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=63390s) | 19:32:59 | Comparar objetos, classes e herança | Modelar uma regra e comparar com composição; não converter todo o projeto em classes. |
| 21, 161 | [19:32:59](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=70379s) | 20:30:57 | Entender chamadas assíncronas | Prever a ordem de execução e reproduzir uma falha. |
| 22, 55 | [20:30:57](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=73857s) | 21:12:47 | Consumir API com Promise e fetch | Tratar uma resposta HTTP de erro na lista de chamados. |
| 22, 56 | [21:12:47](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=76367s) | 22:14:09 | Reescrever o fluxo com async/await | Tratar rejeição e conferir o estado de carregamento; encerrar antes da conclusão do curso. |

## SuperSimpleDev — React

[Vídeo completo](https://www.youtube.com/watch?v=TtPXvEcE11E) · [Material do autor](https://github.com/SuperSimpleDev/react-course)

Consulte o bloco de Vite antes de iniciar o app. Rotas e chamadas ao backend
podem ser consultadas por necessidade já nos dias 62–66; a retomada completa
acontece nas revisões. Faça uma funcionalidade por sessão.

| Dias | Assistir a partir de | Parar em | Foco | Prática sem copiar |
|---|---|---|---|---|
| 62 | [00:01:20](https://www.youtube.com/watch?v=TtPXvEcE11E&t=80s) | 00:40:16 | Entender JSX | Renderizar um chamado estático com seus próprios dados. |
| 62, 63 | [00:40:16](https://www.youtube.com/watch?v=TtPXvEcE11E&t=2416s) | 01:36:49 | Dividir componentes e passar dados | Separar lista e item do TicketAtlas; chatbot é laboratório de interface. |
| 63, 64 | [01:36:49](https://www.youtube.com/watch?v=TtPXvEcE11E&t=5809s) | 02:42:41 | Atualizar estado por eventos | Controlar formulário e mudança de status. |
| 65, 66 | [02:42:41](https://www.youtube.com/watch?v=TtPXvEcE11E&t=9761s) | 03:48:49 | Consolidar hooks e interface | Reproduzir um bug de estado e corrigi-lo; chatbot ainda não é uma aula de LLM. |
| 62 | [03:48:49](https://www.youtube.com/watch?v=TtPXvEcE11E&t=13729s) | 04:59:29 | Consultar configuração com Vite | Ler o início deste bloco antes de criar seu app; usar o projeto Vite do Forge e voltar a JSX. |
| 111, 204 | [04:59:29](https://www.youtube.com/watch?v=TtPXvEcE11E&t=17969s) | 06:09:59 | Navegar entre lista e detalhe | Criar rota de chamado inexistente; ecommerce é exemplo para comparação. |
| 62, 65, 205 | [06:09:59](https://www.youtube.com/watch?v=TtPXvEcE11E&t=22199s) | 08:00:58 | Carregar dados do backend | Consultar fetch quando necessário; demonstrar carregamento, vazio e erro com a API própria. |
| 63, 64, 209 | [08:00:58](https://www.youtube.com/watch?v=TtPXvEcE11E&t=28858s) | 08:50:10 | Gravar e atualizar a tela | Submeter um chamado e impedir ação duplicada durante envio. |
| 94, 210 | [08:50:10](https://www.youtube.com/watch?v=TtPXvEcE11E&t=31810s) | 09:50:31 | Testar a interface | Testar um comportamento observável do TicketAtlas, incluindo erro. |
| 210, 243, 245 | [09:50:31](https://www.youtube.com/watch?v=TtPXvEcE11E&t=35431s) | 10:41:06 | Consultar build e publicação | Reproduzir o build; o Forge mantém seu destino de deploy, sem exigir AWS para seguir o vídeo. |
| 225 | [10:41:06](https://www.youtube.com/watch?v=TtPXvEcE11E&t=38466s) | 10:50:13 | Revisar diferenças do React 19 | Identificar uma diferença que afete o código que você escreveu. |
| 66, 208 | [10:50:13](https://www.youtube.com/watch?v=TtPXvEcE11E&t=39013s) | 11:24:12 | Tipar componentes | Aplicar os tipos de chamado e remover uma suposição insegura. |
| 252, 254 | [11:24:12](https://www.youtube.com/watch?v=TtPXvEcE11E&t=41052s) | 11:31:09 | Consultar interface com IA | Implementar a chamada pelo backend com validação; esta seção não cobre RAG, evals e guardrails. |

## DevTiro 1 — Task Tracker

[Vídeo completo](https://www.youtube.com/watch?v=brnazVsG4cY) · [Material do autor](https://github.com/devtiro/devtiro-task-app-v1)

| Dias | Assistir a partir de | Parar em | Foco | Prática sem copiar |
|---|---|---|---|---|
| 95, 106 | [00:00:00](https://www.youtube.com/watch?v=brnazVsG4cY&t=0s) | 00:41:48 | Planejar e iniciar o backend | Desenhar o contrato antes de implementar; usar a interface fornecida apenas para testar a API. |
| 107 | [00:41:48](https://www.youtube.com/watch?v=brnazVsG4cY&t=2508s) | 01:23:32 | Modelar entidades, DTOs e persistência | Escrever um mapper manual e justificar a relação entre tarefa e lista. |
| 108, 110 | [01:23:32](https://www.youtube.com/watch?v=brnazVsG4cY&t=5012s) | 02:06:04 | Implementar operações de listas | Criar um endpoint equivalente no LedgerFlow; o teste concorrente do Forge continua sendo sua entrega. |
| 111, 112 | [02:06:04](https://www.youtube.com/watch?v=brnazVsG4cY&t=7564s) | 02:51:17 | Implementar operações de tarefas | Acrescentar um filtro por prioridade e um teste sem olhar a solução. |

## DevTiro 2 — Blog Platform

[Vídeo completo](https://www.youtube.com/watch?v=Gd6AQsthXNY) · [Material do autor](https://github.com/devtiro/devtiro-blog-app)

| Dias | Assistir a partir de | Parar em | Foco | Prática sem copiar |
|---|---|---|---|---|
| 164 | [00:00:00](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=0s) | 01:11:06 | Revisar domínio e relações | Desenhar quem pode ler e alterar cada recurso; consultar setup apenas se necessário. |
| 165 | [01:11:06](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=4266s) | 01:48:19 | Construir endpoints e tratar erros | Reproduzir uma entrada inválida e escrever um teste próprio. |
| 166, 167, 168 | [01:48:19](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=6499s) | 02:31:06 | Estudar autenticação com Spring Security e JWT | Testar usuário sem permissão no LedgerFlow; comparar a implementação com a política do Forge. |
| 169, 170 | [02:31:06](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=9066s) | 03:54:54 | Operar recursos e rascunhos | Criar um caso em que outro usuário tenta alterar um recurso; conferir autorização no servidor. |
| 173 | [03:54:54](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=14094s) | 03:58:11 | Revisar o projeto construído | Explicar uma diferença entre autorização em Spring e NestJS. |

## DevTiro 3 — Event Ticket Platform

[Vídeo completo](https://www.youtube.com/watch?v=vK-KQZ8cpbU) · [Material do autor](https://github.com/devtiro/devtiro-event-ticket-app)

| Dias | Assistir a partir de | Parar em | Foco | Prática sem copiar |
|---|---|---|---|---|
| 307, 308 | [00:00:00](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=0s) | 01:34:36 | Planejar domínio, API e arquitetura | Desenhar o fluxo de compra e os limites de cada módulo antes de ver a implementação. |
| 342, 343 | [01:34:36](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=5676s) | 02:02:01 | Preparar PostgreSQL, Keycloak e projeto | Explicar realm e cliente; manter portas distintas das dos outros laboratórios. |
| 343, 344 | [02:02:01](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=7321s) | 03:11:15 | Implementar entidades e segurança inicial | Conferir vínculo entre identidade e usuário; produzir um teste com token inválido. |
| 344, 345 | [03:11:15](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=11475s) | 05:38:27 | Construir operações de eventos | Implementar uma operação por vez e um erro de permissão; retomar o restante em outra sessão. |
| 345 | [05:38:27](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=20307s) | 06:12:41 | Separar consulta pública e usuários | Testar diferença entre recurso publicado e privado. |
| 346 | [06:12:41](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=22361s) | 06:58:11 | Comprar ingresso e restringir ações por papel | Adicionar teste próprio de concorrência e compra repetida; não assumir que o vídeo já resolve esses casos. |
| 347, 348 | [06:58:11](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=25091s) | 07:46:14 | Consultar e validar ingressos | Impedir segundo uso do mesmo ingresso e demonstrar a rejeição por teste. |

## JS Mastery 1 — App de filmes em React

[Vídeo completo](https://www.youtube.com/watch?v=dCLhUialKPQ) · [Material do autor](https://www.youtube.com/watch?v=dCLhUialKPQ)

O recorte principal termina em **01:39:07**, antes do ranking com Appwrite.
A API própria do Forge fornece a variação do exercício.

| Dias | Assistir a partir de | Parar em | Foco | Prática sem copiar |
|---|---|---|---|---|
| 66 | [00:05:08](https://www.youtube.com/watch?v=dCLhUialKPQ&t=308s) | 00:43:27 | Consultar fundamentos com outro exemplo | Usar como alternativa ao trecho equivalente de SuperSimpleDev, sem assistir aos dois por obrigação. |
| 204 | [00:43:27](https://www.youtube.com/watch?v=dCLhUialKPQ&t=2607s) | 01:02:56 | Montar a interface manualmente | Escrever card e lista; adaptar o visual à lista de chamados. |
| 205 | [01:02:56](https://www.youtube.com/watch?v=dCLhUialKPQ&t=3776s) | 01:30:12 | Consumir API e exibir resultados | Usar a API do TicketAtlas na variação; tratar resposta vazia e erro. |
| 207, 209 | [01:30:12](https://www.youtube.com/watch?v=dCLhUialKPQ&t=5412s) | 01:39:07 | Implementar busca e reduzir chamadas | Criar filtro com debounce e demonstrar que resultado antigo não sobrescreve busca nova. |

## JS Mastery 2 — Catálogo de vídeos em React

[Vídeo completo](https://www.youtube.com/watch?v=FHTbsZEJspU)

Projeto de 2022: use os capítulos de comportamento e compare a configuração
com seu React/Vite atual. A variação usa a API própria ou fixtures; não depende
de contratar a API externa do tutorial. Material UI é escolha do autor.

| Dias | Assistir a partir de | Parar em | Foco | Prática sem copiar |
|---|---|---|---|---|
| 160 | [00:14:55](https://www.youtube.com/watch?v=FHTbsZEJspU&t=895s) | 00:50:02 | Construir layout e navegação | Recriar o menu do TicketAtlas com foco visível e testar teclado. |
| 158 | [00:50:02](https://www.youtube.com/watch?v=FHTbsZEJspU&t=3002s) | 01:31:07 | Consumir dados e renderizar cards | Usar uma resposta da API própria ou fixture local e testar lista vazia. |
| 204 | [01:31:07](https://www.youtube.com/watch?v=FHTbsZEJspU&t=5467s) | 01:51:30 | Criar página de detalhe por rota | Aplicar a rota ao detalhe de chamado e tratar identificador inexistente. |
| 207, 209 | [01:51:30](https://www.youtube.com/watch?v=FHTbsZEJspU&t=6690s) | 02:17:30 | Buscar e navegar até o detalhe | Tratar busca sem resultado e falha da API sem perder o texto digitado. |

## JS Mastery 3 — Plataforma de arquivos (após Next.js)

[Vídeo completo](https://www.youtube.com/watch?v=lie0cr3wESQ) · [Material do autor](https://www.youtube.com/watch?v=lie0cr3wESQ)

O tutorial completo usa Next.js e Appwrite. Os recortes são comparação de
funcionalidades; antes deles, consulte 00:03:55–00:22:22 para orientação no
projeto. Se Next.js ainda for novo, adie este laboratório até estudar suas
rotas. Escreva upload e autorização na sua API NestJS/Spring.

| Dias | Assistir a partir de | Parar em | Foco | Prática sem copiar |
|---|---|---|---|---|
| Após Next.js, opcional | [02:27:31](https://www.youtube.com/watch?v=lie0cr3wESQ&t=8851s) | 03:32:49 | Consultar upload, rotas e cards | Pré-requisito: compreender React e rotas do Next.js. Implementar anexos no backend próprio; não pressupor que o recorte rode isoladamente. |
| Após Next.js, opcional | [03:32:49](https://www.youtube.com/watch?v=lie0cr3wESQ&t=12769s) | 04:26:48 | Renomear, compartilhar e excluir | Desenhar e testar permissão de acesso aos anexos do TicketAtlas. |
| Após Next.js, opcional | [04:26:48](https://www.youtube.com/watch?v=lie0cr3wESQ&t=16008s) | 05:03:03 | Filtrar, buscar e ordenar arquivos | Adicionar ordenação estável e um teste de acesso negado. |

## Limites e retomada

A segurança ensinada em um vídeo é ponto de partida. Continue os testes de
isolamento, concorrência, idempotência e falhas do Forge. O chatbot inicial do
curso React e os tutoriais de interface não substituem a matriz A0–A8 de IA.

No app de arquivos, autenticação por Appwrite e no curso React, deploy em AWS
são escolhas dos autores: o núcleo mantém a API e o ambiente do Forge.
Não foi incluído um tutorial de SaaS com agente pronto como base de IA;
primeiro vêm API direta, validação, RAG, evals e ferramentas restritas.

O site do [DevTiro](https://www.devtiro.com/) informa o encerramento do projeto;
os [materiais públicos](https://github.com/devtiro) continuam como referência.
Use os repositórios linkados em vez de depender da comunidade encerrada.
