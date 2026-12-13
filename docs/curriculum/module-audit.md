# Auditoria de módulos e exercícios

Inventário de arquivos em 22/11/2026. Preparado descreve presença de material, não aprovação ou conclusão do aluno. Os exercícios futuros podem falhar intencionalmente. Código e testes existentes foram preservados.

| Stack | Unidades | Missões | Avaliação de cobertura |
|---|---:|---:|---|
| javascript | 27 | 432 | 27 unidades cobrem a ementa da linguagem; prática de projeto e revisões continuam necessárias. |
| typescript | 9 | 134 | O primeiro fluxo do TicketAtlas está no ts-09. As demais unidades cobrem fundamentos e tipos avançados para consulta e prática. |
| node | 7 | 112 | 7 unidades cobrem runtime, I/O e HTTP; cliente e CRUD sem framework receberam sessões próprias. |
| java | 3 | 30 | 3 unidades são uma base parcial. I/O, exceções, dinheiro/datas, JDBC e HTTP têm catálogo antes de Spring; não são exercícios já entregues. |
| sql | 8 | 28 | 8 unidades. Catálogo de missões agora independente dos comentários TODO do aluno. |
| dsa | 1 | 8 | Unidade inicial e ciclo paralelo de 60 sessões; futuro material preparado por aproximação. |

Linux operacional, C, Java sem Spring, IaC e aplicações TS possuem novos nós de catálogo no painel. Não foram geradas soluções ou suítes fictícias para unidades distantes. A matriz completa permite consultar tópicos e navegar para o dia e a unidade preparados.

| ID | Unidade preparada | Missões | Diretório |
|---|---|---:|---|
| js-01 | Unidade 1 — Valores, tipos e operadores | 16 | exercises/01-javascript-core/unit-01-values-types-operators |
| js-02 | Unidade 2 — Controle de fluxo | 16 | exercises/01-javascript-core/unit-02-control-flow |
| js-03 | Unidade 3 — Funções | 16 | exercises/01-javascript-core/unit-03-functions |
| js-04 | Unidade 4 — Escopo léxico | 16 | exercises/01-javascript-core/unit-04-lexical-scope |
| js-05 | Unidade 5 — Closures | 16 | exercises/01-javascript-core/unit-05-closures |
| js-06 | Unidade 6 — Arrays e objetos | 16 | exercises/01-javascript-core/unit-06-arrays-objects |
| js-07 | Unidade 7 — Referências, mutabilidade e cópias | 16 | exercises/01-javascript-core/unit-07-references-mutability-copies |
| js-08 | Unidade 8 — Funções de alta ordem | 16 | exercises/01-javascript-core/unit-08-higher-order-functions |
| js-09 | Unidade 9 — map, filter, find, some, every, reduce | 16 | exercises/01-javascript-core/unit-09-map-filter-reduce |
| js-10 | Unidade 10 — Destructuring | 16 | exercises/01-javascript-core/unit-10-destructuring |
| js-11 | Unidade 11 — Spread e rest | 16 | exercises/01-javascript-core/unit-11-spread-rest |
| js-12 | Unidade 12 — Tratamento de erros | 16 | exercises/01-javascript-core/unit-12-error-handling |
| js-13 | Unidade 13 — Classes e protótipos | 16 | exercises/01-javascript-core/unit-13-classes-prototypes |
| js-14 | Unidade 14 — `this` | 16 | exercises/01-javascript-core/unit-14-this |
| js-15 | Unidade 15 — Iterables e generators | 16 | exercises/01-javascript-core/unit-15-iterables-generators |
| js-16 | Unidade 16 — Regular expressions | 16 | exercises/01-javascript-core/unit-16-regex |
| js-17 | Unidade 17 — Módulos ES | 16 | exercises/01-javascript-core/unit-17-es-modules |
| js-18 | Unidade 18 — Callbacks | 16 | exercises/01-javascript-core/unit-18-callbacks |
| js-19 | Unidade 19 — Promises | 16 | exercises/01-javascript-core/unit-19-promises |
| js-20 | Unidade 20 — async/await | 16 | exercises/01-javascript-core/unit-20-async-await |
| js-21 | Unidade 21 — Promise.all, allSettled, race e any | 16 | exercises/01-javascript-core/unit-21-promise-combinators |
| js-22 | Unidade 22 — Erros assíncronos | 16 | exercises/01-javascript-core/unit-22-async-errors |
| js-23 | Unidade 23 — Event loop em nível de linguagem | 16 | exercises/01-javascript-core/unit-23-event-loop |
| js-24 | Unidade 24 — JSON | 16 | exercises/01-javascript-core/unit-24-json |
| js-25 | Unidade 25 — Imutabilidade | 16 | exercises/01-javascript-core/unit-25-immutability |
| js-26 | Unidade 26 — Legibilidade, coesão e funções pequenas | 16 | exercises/01-javascript-core/unit-26-readability-cohesion |
| js-27 | Unidade 27 — Big O básico | 16 | exercises/01-javascript-core/unit-27-big-o-basics |
| java-01 | Unidade 1 — Tipos, controle de fluxo e métodos em Java | 10 | exercises/13-java-core/units/unit-01-tipos-controle-metodos |
| java-02 | Unidade 2 — Classes, records, enums e interfaces | 10 | exercises/13-java-core/units/unit-02-classes-records-interfaces |
| java-03 | Unidade 3 — Coleções e Streams | 10 | exercises/13-java-core/units/unit-03-colecoes-streams |
| sql-01 | Modelo relacional, tabelas e constraints | 4 | exercises/04-sql-postgresql/unit-01-modelagem-constraints |
| sql-02 | CRUD, filtros e ordenação | 5 | exercises/04-sql-postgresql/unit-02-crud-filtros-ordenacao |
| sql-03 | Joins, agregações, CTEs e views | 4 | exercises/04-sql-postgresql/unit-03-joins-agregacoes-cte-views |
| sql-04 | Transações, ACID e isolamento | 3 | exercises/04-sql-postgresql/unit-04-transacoes-isolamento |
| sql-05 | Concorrência, locks e deadlocks | 1 | exercises/04-sql-postgresql/unit-05-concorrencia-locks-deadlocks |
| sql-06 | Índices, EXPLAIN e performance | 3 | exercises/04-sql-postgresql/unit-06-indices-explain-performance |
| sql-07 | Migrations, seed e paginação | 4 | exercises/04-sql-postgresql/unit-07-migrations-seed-paginacao |
| sql-08 | Segurança, N+1 e operação básica | 4 | exercises/04-sql-postgresql/unit-08-seguranca-n1-operacao |
| ts-01 | Unidade 1 — Anotações, inferência, tipos primitivos, arrays e tuplas | 16 | exercises/02-typescript-core/unit-01-anotacoes-inferencia-primitivos |
| ts-02 | Unidade 2 — Interfaces, propriedades opcionais, readonly, unions, intersections e tipos literais | 16 | exercises/02-typescript-core/unit-02-interfaces-unions-literais |
| ts-03 | Unidade 3 — Narrowing, type guards e discriminated unions | 16 | exercises/02-typescript-core/unit-03-narrowing-guards-discriminated-unions |
| ts-04 | Unidade 4 — Tipos de função, generics, constraints e overloads | 16 | exercises/02-typescript-core/unit-04-funcoes-generics |
| ts-05 | Unidade 5 — Tipos utilitários avançados, keyof, typeof e tipos condicionais | 16 | exercises/02-typescript-core/unit-05-tipos-utilitarios-avancados |
| ts-06 | Unidade 6 — Classes abstratas, interfaces e composição | 16 | exercises/02-typescript-core/unit-06-classes-abstratas-composicao |
| ts-07 | Unidade 7 — Módulos com tipos, declarações ambientes, `unknown`, `never` e `any` | 16 | exercises/02-typescript-core/unit-07-modulos-unknown-never-any |
| ts-08 | Unidade 8 — tsconfig, strict mode, erros tipados e validação em runtime | 16 | exercises/02-typescript-core/unit-08-tsconfig-strict-validacao-runtime |
| ts-09 | TicketAtlas em TypeScript | 6 | exercises/02-typescript-core/unit-09-ticketatlas |
| node-01 | Unidade 1 — Runtime do Node, event loop, blocking vs non-blocking | 16 | exercises/03-node-core/unit-01-runtime-event-loop |
| node-02 | Unidade 2 — Módulos (ESM/CJS), process, sinais de OS e variáveis de ambiente | 16 | exercises/03-node-core/unit-02-modulos-process-ambiente |
| node-03 | Unidade 3 — node:fs, node:path e segurança de caminhos | 16 | exercises/03-node-core/unit-03-fs-path |
| node-04 | Unidade 4 — Buffer, streams, pipeline e backpressure | 16 | exercises/03-node-core/unit-04-buffers-streams-backpressure |
| node-05 | Unidade 5 — EventEmitter e Timers | 16 | exercises/03-node-core/unit-05-eventemitter-timers |
| node-06 | Unidade 6 — `node:http` nativo, `node:url` e `node:crypto` | 16 | exercises/03-node-core/unit-06-http-nativo-url-crypto |
| node-07 | Unidade 7 — Processos, worker threads, graceful shutdown e logs | 16 | exercises/03-node-core/unit-07-processos-graceful-shutdown-logs |
| dsa-01 | DSA — Sessão 01 — Big O e arrays | 8 | exercises/12-dsa-algorithms/session-01-big-o-arrays |
