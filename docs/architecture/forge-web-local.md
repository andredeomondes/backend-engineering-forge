# Forge Web Local — arquitetura

## Objetivo

Oferecer uma experiência de estudo pelo navegador sem substituir o código, os
testes ou o material versionado do repositório. O sistema roda apenas em
`127.0.0.1` e não depende de conta ou serviço externo. A validação das
unidades SQL usa PostgreSQL em container via Docker Compose.

## Fontes da verdade

| Informação | Fonte |
| --- | --- |
| Aulas, enunciados e dicas | Markdown em `exercises/` |
| Implementação do aluno | `exercises.js` |
| Validação | `exercises.test.js` |
| Sessões, progresso e revisões | `.forge/forge.db` |
| Backup e portabilidade | JSON |
| Relatórios tabulares | CSV |

## Sincronização entre computadores

`tools/forge-core/sync.js` alinha `.forge/forge.db` e o `localStorage` com
`progress/forge-state.json` (mescla em três vias com a última base, guardada em
`.forge/sync-base.json`), faz commit só desse arquivo e dos exercícios salvos
pelo app, rebase sobre o upstream e push. A lógica pura de estado e mescla fica
em `sync-state.js` (testada em `sync-state.test.js`); `sync-merge-driver.js` é o
merge driver que o `.gitattributes` liga ao arquivo de estado. Rotas:
`GET /api/sync/status`, `POST /api/sync/now` e `POST /api/sync/client-state`.

## Componentes

```text
React local
    │
    ▼
API Node/Express ─────── Markdown e arquivos de teste
    │
    ├─────────────── execução permitida de node --test
    │
    ▼
SQLite local
```

O executor nunca aceita um caminho arbitrário enviado pelo navegador. A unidade
é descoberta no currículo e o caminho do teste precisa permanecer dentro do
workspace e terminar em `exercises.test.js` ou `exercises.test.ts`. Java usa
o seletor Maven da unidade. SQL usa `tools/forge-sql/run-unit.js` com o ID
catalogado; executa `exercises.sql` e `checks.sql` no PostgreSQL local. Não
há execução individual de missões SQL. Uma execução representa um lote de
validação do schema, não a quantidade de assertions do arquivo.

## Gates e revisão

Missões podem ser concluídas por teste verde ou marcação manual. Concluir
todas as missões conclui a unidade e agenda revisões em 2, 7 e 30 dias.
A marcação manual não registra execução nem aprovação de testes. O painel
exibe separadamente total, missões com verde, marcações manuais e pendências,
além do estado da última execução da suíte completa.

O selo ★ exige suíte verde, reflexão de ao menos 30 caracteres e confiança
3 ou maior. Ele é opcional. Uma falha de execução preserva marcações manuais
e a conclusão existente; a suíte só ganha verde quando as verificações passam.

Para validar SQL, inicie o Docker Desktop e use **Unidade → 4 · Fechar unidade
→ Executar todos** (ou `npm run sql:test -- sql-01`). Consulte a saída da
execução para diferenciar indisponibilidade do Docker de erro no schema.

O nível mais alto de dica revelada é registrado para produzir uma métrica de
autonomia. Essa métrica não é nota; serve para perceber quando a ajuda está
diminuindo com a prática.

## Execução

```bash
npm run forge:web
npm run build:web
npm run typecheck
npm run test:system
```

## Evolução do roteiro no navegador

O roteiro passou de 365 para 379 dias ao inserir HTML/CSS/DOM antes de React.
A chave local anterior, forge-roadmap-completed, é lida como legado.
forge-roadmap-browser-bridge-completed guarda a nova sequência. Na ausência
da chave nova, os dias antigos 1–16 continuam iguais e os dias 17–365 avançam
14 posições. O primeiro salvamento escreve somente a chave nova. As marcações
legadas continuam disponíveis e a migração não acessa o SQLite.

## Algoritmos em paralelo

A página **Algoritmos** oferece uma prática local em Java, tentativa de
20–30 min e revisão agendada. Registros ficam em algorithm_attempts no SQLite,
com identificador idempotente por envio, e integram o backup JSON. Backups
antigos sem o campo algorithmAttempts preservam os registros existentes.
O painel não escreve nas tabelas de unidades, sessões ou tópicos da formação.
Rotas locais: GET /api/algorithms e POST /api/algorithms/attempts.

O GET de Algoritmos também retorna calendário de 60 sessões e primeiro dia
pendente. POST /api/algorithms/days marca ou reabre uma sessão. A tabela
algorithm_calendar_progress guarda dias de 1 a 60 e entra em algorithmDays no
backup. Dados antigos sem esse campo preservam os dias atuais. Os links e os
resumos do catálogo estão em tools/forge-core/algorithm-calendar.js. Tentativas
e conclusão de sessões são independentes, inclusive com problema em andamento.

## Matriz e roteiro completos — versão 3

A fonte única de módulos, tópicos, briefs e carga é
`docs/curriculum/formation-plan.json`. O renderizador
`node tools/forge-core/render-formation.js` produz roteiro, matriz e auditoria.
São 540 sessões: 498 de núcleo e 42 de aprofundamento. Extensões são sequências
independentes por escolha. A tela Matriz permite busca, filtro, consulta de
assuntos e abertura do dia/unidade. Roteiro e Dia atual usam a mesma fonte.

O localStorage novo é `forge-formation-v3-completed`. Na ausência dele,
`formation-progress.json` mapeia os 379 dias da chave browser-bridge para a
mesma atividade. A chave original de 365 dias passa antes pela migração da
ponte. As chaves antigas permanecem intactas. Os novos dias nunca herdam
marcação. Progresso de unidades, tópicos, algoritmos e sessões SQLite não é
reinicializado; a porcentagem da trilha pode cair com a ampliação do catálogo.

Os catálogos `exercise-catalog.json` de SQL preservam IDs e missões quando o
aluno remove TODOs. Enunciado, código e checks não são alterados por isso.
