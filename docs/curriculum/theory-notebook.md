# Teoria e resumo no classificador

Use 20 minutos do bloco de estudo para a teoria. Reserve os últimos 10
minutos de prática para escrever ou atualizar sua folha A4. Comece a
próxima sessão tentando explicar o conceito de memória e consulte a folha
para conferir.

As aulas da [ponte de navegador](browser-foundations.md), dias 43–45, usam
a divisória React e web. No roteiro, os dias 46–56 têm objetivos para as
próximas aulas, preparadas conforme o avanço.

## Como arquivar e consultar

- **Cabeçalho:** título pesquisável, número do dia, data e unidade quando houver.
- **Explicação:** escreva de duas a quatro frases com suas palavras. Use uma
  pergunta que você conseguiria localizar depois, como “Quando uso uma FK?”.
- **Visual:** desenhe a relação, o fluxo ou o gráfico que ajuda a recuperar
  a ideia. Inclua rótulos em vez de decorar o desenho.
- **Aplicação:** anote um caso de trabalho ou do projeto e quando a técnica
  tem limite.
- **Evidência:** registre entrada, previsão, resultado e um erro observado.
- **Consulta:** mantenha um índice em cada classificador com tema, dia e folha.
  Se o assunto voltar, acrescente o caso novo à folha ou indique a continuação.

Divisórias sugeridas: **JS, TS e Node**, **Java e Spring**, **SQL e PostgreSQL**,
**React e web**, **Arquitetura e produção** e **Automação e IA**.

## Excalidraw como apoio visual

Use um desenho Excalidraw quando relações, etapas ou comparações ajudarem a
entender o assunto. Para fluxos pequenos, Mermaid também serve. O desenho
acompanha a explicação e a prática; a folha A4 registra sua compreensão.

Os [desenhos existentes](../../notes/resumos/README.md) ficam em
`notes/resumos/`. Abra um arquivo `.excalidraw` pela opção **Abrir** do
Excalidraw. Eles são material de apoio, não evidência de exercício concluído.

Nas próximas aulas preparadas conforme seu avanço, organize o visual assim:

1. **Conceito:** uma pergunta central, como “O que uma FK garante?”.
2. **Analogia:** uma situação conhecida, indicando também onde a comparação
   deixa de representar o comportamento real.
3. **Funcionamento:** caixas, setas e rótulos mostrando o caminho dos dados,
   uma relação ou uma comparação de resultados.
4. **Aplicação:** um caso no TicketAtlas ou LedgerFlow e um erro ou limite
   que você deve reconhecer.

Para levar à A4, escolha um único diagrama principal e redesenhe sem olhar.
Explique as setas com suas palavras, confira o material e corrija. Acrescente
um exemplo seu e a pergunta que o resumo responde. Não precisa reproduzir
todas as caixas: a folha deve ser legível e fácil de consultar.

Use o tempo já reservado ao resumo. Se o desenho ficar grande, divida por
pergunta em folhas relacionadas e registre a continuação no índice. Material
novo será preparado para a sessão próxima, sem antecipar soluções de missões.

## Dia 15 — Selecionar dados com filter ou find

**Classificador:** JS, TS e Node.

**Conceito.** Os dois métodos recebem um predicado, uma função que decide se um
item atende a uma condição. `filter` devolve um array com todos os itens aceitos.
`find` para no primeiro item aceito e devolve esse item ou `undefined`.

**Analogia.** Uma triagem pode separar todos os chamados urgentes numa fila ou
procurar o primeiro urgente para atender agora. A mesma regra produz duas
respostas com formatos diferentes.

```text
Chamados: [normal, urgente A, urgente B]
filter  ─────────► [urgente A, urgente B]
find    ─────────► urgente A
```

**Onde aplicar.** No TicketAtlas, uma lista filtrada pode mostrar chamados
urgentes em memória. Para buscar um chamado específico numa lista pequena,
`find` permite tratar a ausência explicitamente. Com muitos registros
persistidos, pratique delegar a consulta ao banco.

**Verifique antes de escrever.** Preveja o resultado com zero, um e dois itens
que atendem à condição. Compare com o comportamento de uma missão de `js-09`.

**Na A4.** Desenhe as duas saídas. Anote como seu código diferencia uma lista
vazia de `undefined` e cite um caso de uso para cada método.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [00:02:01](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=121s) → **parar em 01:07:32**. Revisão de valores, contas e texto. Revisar apenas se precisar; transformar dados de um chamado sem copiar.
- **SuperSimpleDev — JavaScript:** [07:42:28](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=27748s) → **parar em 09:28:26**. Revisão de listas e repetição. Filtrar e resumir chamados em memória antes de comparar com SQL.

## Dia 16 — Chaves e constraints

**Classificador:** SQL e PostgreSQL.

**Conceito.** Uma chave primária identifica cada linha. Uma chave estrangeira
garante que um valor de referência aponte para uma linha existente. Use
`NOT NULL` junto à chave estrangeira se a relação for obrigatória. `CHECK`
valida uma regra sobre a linha, como um valor dentro de uma faixa.

**Analogia.** O número de protocolo identifica o chamado. O identificador do
responsável funciona como uma referência à ficha de uma pessoa já cadastrada.

```mermaid
erDiagram
    USUARIO o|--o{ CHAMADO : responde_por
```

```text
USUÁRIO 0..1 ◄──── responsável ──── CHAMADO
Um usuário pode ser responsável por zero ou vários chamados.
```

**Onde aplicar.** A API do TicketAtlas pode explicar o erro de atribuição
ao usuário. O banco mantém a regra mesmo quando a gravação vem de um script
ou outro serviço.

**Verifique antes de escrever.** Preveja o que acontece em `sql-01` com uma
referência válida, uma inexistente e uma ausente. Confira conforme o esquema
do exercício.

**Na A4.** Desenhe a relação, diferencie PK, FK e NOT NULL, anote um erro
observado e responda: “Por que manter a regra no banco se a API já valida?”.

## Dia 17 — Inferência e anotações em TypeScript

**Classificador:** JS, TS e Node.

**Conceito.** O compilador pode inferir tipos a partir de valores e do
contexto. Uma anotação explicita o contrato esperado, especialmente em
fronteiras como parâmetros e retornos. O tipo TypeScript é verificado antes
da execução. Dados enviados por um cliente precisam de validação em execução.

**Analogia.** Uma ficha de cadastro descreve o formato esperado. A conferência
no balcão é que detecta se o preenchimento recebido está correto.

```mermaid
flowchart LR
    A[Código e tipos] --> B[Verificação TypeScript]
    C[JSON recebido] --> D[Validação em execução]
```

```text
Escrita: código e tipos ───► compilador
Execução: JSON recebido ───► validação ───► aplicação
```

**Onde aplicar.** No TicketAtlas, tipe parâmetros e resultados internos.
Verifique o corpo da requisição antes de entregar os dados à regra de negócio.

**Verifique antes de escrever.** Em `ts-01`, compare uma variável inicializada
com um número e uma entrada JSON inesperada. Identifique onde aparece cada erro.

**Na A4.** Registre um exemplo inferido, um anotado e uma entrada que precisa
de validação. Desenhe as duas etapas e escreva como diferenciaria seus erros.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [01:51:06](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=6666s) → **parar em 05:25:46**. Revisão de variáveis, decisões, funções e objetos. Consultar só a lacuna encontrada nos exercícios; manter as unidades já concluídas.

## Dia 18 — Filtros e ordenação no PostgreSQL

**Classificador:** SQL e PostgreSQL.

**Conceito.** `WHERE` escolhe as linhas que atendem à condição. `ORDER BY`
define a ordem do resultado. Para uma ordem estável entre empates, use um
segundo critério que desambigue, como um identificador único.

**Analogia.** Numa pilha de fichas, primeiro separe as da fila de atendimento.
Depois ordene por prioridade e use o protocolo para desempatar.

```text
Chamados do banco ───► WHERE ───► ORDER BY ───► lista na tela
                       seleção     sequência
```

**Onde aplicar.** No TicketAtlas, filtre no banco por status e ordene a
listagem antes de paginar. Em listas pequenas em memória, compare o papel
de `filter` e da ordenação em JavaScript.

**Verifique antes de escrever.** Em `sql-02`, crie um caso com empate no campo
de ordenação e compare as saídas com e sem o segundo critério.

**Na A4.** Anote o papel das duas cláusulas e desenhe o fluxo. Inclua o
exemplo do empate e uma pergunta de consulta sobre paginação estável.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [07:42:28](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=27748s) → **parar em 09:28:26**. Revisão de listas e repetição. Filtrar e resumir chamados em memória antes de comparar com SQL.


## Dia 19 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [01:51:06](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=6666s) → **parar em 05:25:46**. Revisão de variáveis, decisões, funções e objetos. Consultar só a lacuna encontrada nos exercícios; manter as unidades já concluídas.

## Dia 21 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [09:28:26](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=34106s) → **parar em 10:58:57**. Callbacks e eventos. Implementar eventos da lista; no dia 21 consultar apenas callbacks, retomando DOM na ponte.
- **SuperSimpleDev — JavaScript:** [19:32:59](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=70379s) → **parar em 20:30:57**. Entender chamadas assíncronas. Prever a ordem de execução e reproduzir uma falha.

## Dia 22 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [20:30:57](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=73857s) → **parar em 21:12:47**. Consumir API com Promise e fetch. Tratar uma resposta HTTP de erro na lista de chamados.
- **SuperSimpleDev — JavaScript:** [21:12:47](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=76367s) → **parar em 22:14:09**. Reescrever o fluxo com async/await. Tratar rejeição e conferir o estado de carregamento; encerrar antes da conclusão do curso.

## Dia 23 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [12:28:00](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=44880s) → **parar em 13:56:33**. Separar arquivos e responsabilidades. Extrair uma função do TicketAtlas para módulo próprio.

## Dia 62 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [00:01:20](https://www.youtube.com/watch?v=TtPXvEcE11E&t=80s) → **parar em 00:40:16**. Entender JSX. Renderizar um chamado estático com seus próprios dados.
- **SuperSimpleDev — React:** [00:40:16](https://www.youtube.com/watch?v=TtPXvEcE11E&t=2416s) → **parar em 01:36:49**. Dividir componentes e passar dados. Separar lista e item do TicketAtlas; chatbot é laboratório de interface.
- **SuperSimpleDev — React:** [03:48:49](https://www.youtube.com/watch?v=TtPXvEcE11E&t=13729s) → **parar em 04:59:29**. Consultar configuração com Vite. Ler o início deste bloco antes de criar seu app; usar o projeto Vite do Forge e voltar a JSX.
- **SuperSimpleDev — React:** [06:09:59](https://www.youtube.com/watch?v=TtPXvEcE11E&t=22199s) → **parar em 08:00:58**. Carregar dados do backend. Consultar fetch quando necessário; demonstrar carregamento, vazio e erro com a API própria.

## Dia 63 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [00:40:16](https://www.youtube.com/watch?v=TtPXvEcE11E&t=2416s) → **parar em 01:36:49**. Dividir componentes e passar dados. Separar lista e item do TicketAtlas; chatbot é laboratório de interface.
- **SuperSimpleDev — React:** [01:36:49](https://www.youtube.com/watch?v=TtPXvEcE11E&t=5809s) → **parar em 02:42:41**. Atualizar estado por eventos. Controlar formulário e mudança de status.
- **SuperSimpleDev — React:** [08:00:58](https://www.youtube.com/watch?v=TtPXvEcE11E&t=28858s) → **parar em 08:50:10**. Gravar e atualizar a tela. Submeter um chamado e impedir ação duplicada durante envio.

## Dia 64 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [01:36:49](https://www.youtube.com/watch?v=TtPXvEcE11E&t=5809s) → **parar em 02:42:41**. Atualizar estado por eventos. Controlar formulário e mudança de status.
- **SuperSimpleDev — React:** [08:00:58](https://www.youtube.com/watch?v=TtPXvEcE11E&t=28858s) → **parar em 08:50:10**. Gravar e atualizar a tela. Submeter um chamado e impedir ação duplicada durante envio.

## Dia 65 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [02:42:41](https://www.youtube.com/watch?v=TtPXvEcE11E&t=9761s) → **parar em 03:48:49**. Consolidar hooks e interface. Reproduzir um bug de estado e corrigi-lo; chatbot ainda não é uma aula de LLM.
- **SuperSimpleDev — React:** [06:09:59](https://www.youtube.com/watch?v=TtPXvEcE11E&t=22199s) → **parar em 08:00:58**. Carregar dados do backend. Consultar fetch quando necessário; demonstrar carregamento, vazio e erro com a API própria.

## Dia 66 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [02:42:41](https://www.youtube.com/watch?v=TtPXvEcE11E&t=9761s) → **parar em 03:48:49**. Consolidar hooks e interface. Reproduzir um bug de estado e corrigi-lo; chatbot ainda não é uma aula de LLM.
- **SuperSimpleDev — React:** [10:50:13](https://www.youtube.com/watch?v=TtPXvEcE11E&t=39013s) → **parar em 11:24:12**. Tipar componentes. Aplicar os tipos de chamado e remover uma suposição insegura.
- **JS Mastery 1 — App de filmes em React:** [00:05:08](https://www.youtube.com/watch?v=dCLhUialKPQ&t=308s) → **parar em 00:43:27**. Consultar fundamentos com outro exemplo. Usar como alternativa ao trecho equivalente de SuperSimpleDev, sem assistir aos dois por obrigação.

## Dia 94 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [15:34:37](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=56077s) → **parar em 17:36:30**. Testar comportamento e regressões. Aplicar os conceitos com o test runner já usado pelo Forge; escrever um caso de erro seu.
- **SuperSimpleDev — React:** [08:50:10](https://www.youtube.com/watch?v=TtPXvEcE11E&t=31810s) → **parar em 09:50:31**. Testar a interface. Testar um comportamento observável do TicketAtlas, incluindo erro.

## Dia 95 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 1 — Task Tracker:** [00:00:00](https://www.youtube.com/watch?v=brnazVsG4cY&t=0s) → **parar em 00:41:48**. Planejar e iniciar o backend. Desenhar o contrato antes de implementar; usar a interface fornecida apenas para testar a API.

## Dia 106 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 1 — Task Tracker:** [00:00:00](https://www.youtube.com/watch?v=brnazVsG4cY&t=0s) → **parar em 00:41:48**. Planejar e iniciar o backend. Desenhar o contrato antes de implementar; usar a interface fornecida apenas para testar a API.

## Dia 107 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 1 — Task Tracker:** [00:41:48](https://www.youtube.com/watch?v=brnazVsG4cY&t=2508s) → **parar em 01:23:32**. Modelar entidades, DTOs e persistência. Escrever um mapper manual e justificar a relação entre tarefa e lista.

## Dia 108 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 1 — Task Tracker:** [01:23:32](https://www.youtube.com/watch?v=brnazVsG4cY&t=5012s) → **parar em 02:06:04**. Implementar operações de listas. Criar um endpoint equivalente no LedgerFlow; o teste concorrente do Forge continua sendo sua entrega.

## Dia 110 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 1 — Task Tracker:** [01:23:32](https://www.youtube.com/watch?v=brnazVsG4cY&t=5012s) → **parar em 02:06:04**. Implementar operações de listas. Criar um endpoint equivalente no LedgerFlow; o teste concorrente do Forge continua sendo sua entrega.

## Dia 111 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [04:59:29](https://www.youtube.com/watch?v=TtPXvEcE11E&t=17969s) → **parar em 06:09:59**. Navegar entre lista e detalhe. Criar rota de chamado inexistente; ecommerce é exemplo para comparação.
- **DevTiro 1 — Task Tracker:** [02:06:04](https://www.youtube.com/watch?v=brnazVsG4cY&t=7564s) → **parar em 02:51:17**. Implementar operações de tarefas. Acrescentar um filtro por prioridade e um teste sem olhar a solução.

## Dia 112 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 1 — Task Tracker:** [02:06:04](https://www.youtube.com/watch?v=brnazVsG4cY&t=7564s) → **parar em 02:51:17**. Implementar operações de tarefas. Acrescentar um filtro por prioridade e um teste sem olhar a solução.

## Dia 133 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [17:36:30](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=63390s) → **parar em 19:32:59**. Comparar objetos, classes e herança. Modelar uma regra e comparar com composição; não converter todo o projeto em classes.

## Dia 134 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [17:36:30](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=63390s) → **parar em 19:32:59**. Comparar objetos, classes e herança. Modelar uma regra e comparar com composição; não converter todo o projeto em classes.

## Dia 136 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [17:36:30](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=63390s) → **parar em 19:32:59**. Comparar objetos, classes e herança. Modelar uma regra e comparar com composição; não converter todo o projeto em classes.

## Dia 140 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [17:36:30](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=63390s) → **parar em 19:32:59**. Comparar objetos, classes e herança. Modelar uma regra e comparar com composição; não converter todo o projeto em classes.

## Dia 141 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [12:28:00](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=44880s) → **parar em 13:56:33**. Separar arquivos e responsabilidades. Extrair uma função do TicketAtlas para módulo próprio.

## Dia 144 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [15:34:37](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=56077s) → **parar em 17:36:30**. Testar comportamento e regressões. Aplicar os conceitos com o test runner já usado pelo Forge; escrever um caso de erro seu.

## Dia 147 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [10:58:57](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=39537s) → **parar em 12:28:00**. Laboratório opcional do catálogo e carrinho. Construir manualmente uma lista de serviços; pode continuar nas revisões posteriores.

## Dia 154 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [13:56:33](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=50193s) → **parar em 15:34:37**. Consultar integração de bibliotecas. Trocar uma biblioteca por uma função pequena e explicar a dependência.

## Dia 155 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [13:56:33](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=50193s) → **parar em 15:34:37**. Consultar integração de bibliotecas. Trocar uma biblioteca por uma função pequena e explicar a dependência.

## Dia 156 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [13:56:33](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=50193s) → **parar em 15:34:37**. Consultar integração de bibliotecas. Trocar uma biblioteca por uma função pequena e explicar a dependência.

## Dia 157 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [13:56:33](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=50193s) → **parar em 15:34:37**. Consultar integração de bibliotecas. Trocar uma biblioteca por uma função pequena e explicar a dependência.

## Dia 161 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [19:32:59](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=70379s) → **parar em 20:30:57**. Entender chamadas assíncronas. Prever a ordem de execução e reproduzir uma falha.

## Dia 163 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [15:34:37](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=56077s) → **parar em 17:36:30**. Testar comportamento e regressões. Aplicar os conceitos com o test runner já usado pelo Forge; escrever um caso de erro seu.

## Dia 164 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 2 — Blog Platform:** [00:00:00](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=0s) → **parar em 01:11:06**. Revisar domínio e relações. Desenhar quem pode ler e alterar cada recurso; consultar setup apenas se necessário.

## Dia 165 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 2 — Blog Platform:** [01:11:06](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=4266s) → **parar em 01:48:19**. Construir endpoints e tratar erros. Reproduzir uma entrada inválida e escrever um teste próprio.

## Dia 166 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 2 — Blog Platform:** [01:48:19](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=6499s) → **parar em 02:31:06**. Estudar autenticação com Spring Security e JWT. Testar usuário sem permissão no LedgerFlow; comparar a implementação com a política do Forge.

## Dia 167 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 2 — Blog Platform:** [01:48:19](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=6499s) → **parar em 02:31:06**. Estudar autenticação com Spring Security e JWT. Testar usuário sem permissão no LedgerFlow; comparar a implementação com a política do Forge.

## Dia 168 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 2 — Blog Platform:** [01:48:19](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=6499s) → **parar em 02:31:06**. Estudar autenticação com Spring Security e JWT. Testar usuário sem permissão no LedgerFlow; comparar a implementação com a política do Forge.

## Dia 169 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 2 — Blog Platform:** [02:31:06](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=9066s) → **parar em 03:54:54**. Operar recursos e rascunhos. Criar um caso em que outro usuário tenta alterar um recurso; conferir autorização no servidor.

## Dia 170 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 2 — Blog Platform:** [02:31:06](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=9066s) → **parar em 03:54:54**. Operar recursos e rascunhos. Criar um caso em que outro usuário tenta alterar um recurso; conferir autorização no servidor.

## Dia 173 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 2 — Blog Platform:** [03:54:54](https://www.youtube.com/watch?v=Gd6AQsthXNY&t=14094s) → **parar em 03:58:11**. Revisar o projeto construído. Explicar uma diferença entre autorização em Spring e NestJS.

## Dia 204 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [04:59:29](https://www.youtube.com/watch?v=TtPXvEcE11E&t=17969s) → **parar em 06:09:59**. Navegar entre lista e detalhe. Criar rota de chamado inexistente; ecommerce é exemplo para comparação.
- **JS Mastery 1 — App de filmes em React:** [00:43:27](https://www.youtube.com/watch?v=dCLhUialKPQ&t=2607s) → **parar em 01:02:56**. Montar a interface manualmente. Escrever card e lista; adaptar o visual à lista de chamados.


- **JS Mastery 2 — Catálogo de vídeos:** [01:31:07](https://www.youtube.com/watch?v=FHTbsZEJspU&t=5467s) → **parar em 01:51:30**. Criar página de detalhe por rota. Aplicar a rota ao detalhe de chamado e tratar identificador inexistente.

## Dia 205 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [06:09:59](https://www.youtube.com/watch?v=TtPXvEcE11E&t=22199s) → **parar em 08:00:58**. Carregar dados do backend. Consultar fetch quando necessário; demonstrar carregamento, vazio e erro com a API própria.
- **JS Mastery 1 — App de filmes em React:** [01:02:56](https://www.youtube.com/watch?v=dCLhUialKPQ&t=3776s) → **parar em 01:30:12**. Consumir API e exibir resultados. Usar a API do TicketAtlas na variação; tratar resposta vazia e erro.

## Dia 207 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **JS Mastery 1 — App de filmes em React:** [01:30:12](https://www.youtube.com/watch?v=dCLhUialKPQ&t=5412s) → **parar em 01:39:07**. Implementar busca e reduzir chamadas. Criar filtro com debounce e demonstrar que resultado antigo não sobrescreve busca nova.


- **JS Mastery 2 — Catálogo de vídeos:** [01:51:30](https://www.youtube.com/watch?v=FHTbsZEJspU&t=6690s) → **parar em 02:17:30**. Buscar e navegar até o detalhe. Tratar busca sem resultado e falha da API sem perder o texto digitado.

## Dia 208 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [10:50:13](https://www.youtube.com/watch?v=TtPXvEcE11E&t=39013s) → **parar em 11:24:12**. Tipar componentes. Aplicar os tipos de chamado e remover uma suposição insegura.

## Dia 209 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [08:00:58](https://www.youtube.com/watch?v=TtPXvEcE11E&t=28858s) → **parar em 08:50:10**. Gravar e atualizar a tela. Submeter um chamado e impedir ação duplicada durante envio.
- **JS Mastery 1 — App de filmes em React:** [01:30:12](https://www.youtube.com/watch?v=dCLhUialKPQ&t=5412s) → **parar em 01:39:07**. Implementar busca e reduzir chamadas. Criar filtro com debounce e demonstrar que resultado antigo não sobrescreve busca nova.


- **JS Mastery 2 — Catálogo de vídeos:** [01:51:30](https://www.youtube.com/watch?v=FHTbsZEJspU&t=6690s) → **parar em 02:17:30**. Buscar e navegar até o detalhe. Tratar busca sem resultado e falha da API sem perder o texto digitado.

## Dia 210 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [08:50:10](https://www.youtube.com/watch?v=TtPXvEcE11E&t=31810s) → **parar em 09:50:31**. Testar a interface. Testar um comportamento observável do TicketAtlas, incluindo erro.
- **SuperSimpleDev — React:** [09:50:31](https://www.youtube.com/watch?v=TtPXvEcE11E&t=35431s) → **parar em 10:41:06**. Consultar build e publicação. Reproduzir o build; o Forge mantém seu destino de deploy, sem exigir AWS para seguir o vídeo.

## Dia 225 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [10:41:06](https://www.youtube.com/watch?v=TtPXvEcE11E&t=38466s) → **parar em 10:50:13**. Revisar diferenças do React 19. Identificar uma diferença que afete o código que você escreveu.

## Dia 243 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [09:50:31](https://www.youtube.com/watch?v=TtPXvEcE11E&t=35431s) → **parar em 10:41:06**. Consultar build e publicação. Reproduzir o build; o Forge mantém seu destino de deploy, sem exigir AWS para seguir o vídeo.

## Dia 245 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [09:50:31](https://www.youtube.com/watch?v=TtPXvEcE11E&t=35431s) → **parar em 10:41:06**. Consultar build e publicação. Reproduzir o build; o Forge mantém seu destino de deploy, sem exigir AWS para seguir o vídeo.

## Dia 252 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [11:24:12](https://www.youtube.com/watch?v=TtPXvEcE11E&t=41052s) → **parar em 11:31:09**. Consultar interface com IA. Implementar a chamada pelo backend com validação; esta seção não cobre RAG, evals e guardrails.

## Dia 254 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — React:** [11:24:12](https://www.youtube.com/watch?v=TtPXvEcE11E&t=41052s) → **parar em 11:31:09**. Consultar interface com IA. Implementar a chamada pelo backend com validação; esta seção não cobre RAG, evals e guardrails.

## Dia 307 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [00:00:00](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=0s) → **parar em 01:34:36**. Planejar domínio, API e arquitetura. Desenhar o fluxo de compra e os limites de cada módulo antes de ver a implementação.

## Dia 308 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [00:00:00](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=0s) → **parar em 01:34:36**. Planejar domínio, API e arquitetura. Desenhar o fluxo de compra e os limites de cada módulo antes de ver a implementação.

## Dia 342 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [01:34:36](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=5676s) → **parar em 02:02:01**. Preparar PostgreSQL, Keycloak e projeto. Explicar realm e cliente; manter portas distintas das dos outros laboratórios.

## Dia 343 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [01:34:36](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=5676s) → **parar em 02:02:01**. Preparar PostgreSQL, Keycloak e projeto. Explicar realm e cliente; manter portas distintas das dos outros laboratórios.
- **DevTiro 3 — Event Ticket Platform:** [02:02:01](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=7321s) → **parar em 03:11:15**. Implementar entidades e segurança inicial. Conferir vínculo entre identidade e usuário; produzir um teste com token inválido.

## Dia 344 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [02:02:01](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=7321s) → **parar em 03:11:15**. Implementar entidades e segurança inicial. Conferir vínculo entre identidade e usuário; produzir um teste com token inválido.
- **DevTiro 3 — Event Ticket Platform:** [03:11:15](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=11475s) → **parar em 05:38:27**. Construir operações de eventos. Implementar uma operação por vez e um erro de permissão; retomar o restante em outra sessão.

## Dia 345 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [03:11:15](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=11475s) → **parar em 05:38:27**. Construir operações de eventos. Implementar uma operação por vez e um erro de permissão; retomar o restante em outra sessão.
- **DevTiro 3 — Event Ticket Platform:** [05:38:27](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=20307s) → **parar em 06:12:41**. Separar consulta pública e usuários. Testar diferença entre recurso publicado e privado.

## Dia 346 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [06:12:41](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=22361s) → **parar em 06:58:11**. Comprar ingresso e restringir ações por papel. Adicionar teste próprio de concorrência e compra repetida; não assumir que o vídeo já resolve esses casos.

## Dia 347 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [06:58:11](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=25091s) → **parar em 07:46:14**. Consultar e validar ingressos. Impedir segundo uso do mesmo ingresso e demonstrar a rejeição por teste.

## Dia 348 — Vídeos para a prática do dia

**Referência catalogada.** A entrega e o foco continuam no roteiro.


**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **DevTiro 3 — Event Ticket Platform:** [06:58:11](https://www.youtube.com/watch?v=vK-KQZ8cpbU&t=25091s) → **parar em 07:46:14**. Consultar e validar ingressos. Impedir segundo uso do mesmo ingresso e demonstrar a rejeição por teste.

## Dia 160 — Vídeos para a prática do dia

**Referência catalogada.** Use 10–20 minutos; a prática principal continua no roteiro.

- **JS Mastery 2 — Catálogo de vídeos:** [00:14:55](https://www.youtube.com/watch?v=FHTbsZEJspU&t=895s) → **parar em 00:50:02**. Construir layout e navegação. Recriar o menu do TicketAtlas com foco visível e testar teclado.

## Dia 158 — Vídeos para a prática do dia

**Referência catalogada.** Use 10–20 minutos; a prática principal continua no roteiro.

- **JS Mastery 2 — Catálogo de vídeos:** [00:50:02](https://www.youtube.com/watch?v=FHTbsZEJspU&t=3002s) → **parar em 01:31:07**. Consumir dados e renderizar cards. Usar uma resposta da API própria ou fixture local e testar lista vazia.
