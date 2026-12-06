# ADR 0006 — Matriz completa e roteiro gradual

Data: 22/11/2026. Substitui as estimativas temporais de ADRs 0004/0005,
preservando suas decisões pedagógicas e a identidade das atividades.

## Decisão

Adotar formation-plan.json como fonte de 60 módulos e 540 sessões: 498 de
núcleo (1.067 h), 42 de aprofundamento (90 h), mais 180 h de inglês.
Separar opcionais; não prometer toda a formação em um ano. Manter Java/Spring
principal, TS/NestJS segunda stack, HTML/DOM antes de React, Java e JDBC/HTTP
antes de Spring, C como laboratório e Linux/DevOps progressivos.

O inventário confirmou JS 27, TS 8 (128 missões), Node 7, SQL 8 e Java 3.
Material existente é preparado; conteúdos novos são briefs. Não criar
soluções ou exercícios distantes. Acrescentar fases 29–33 sem renomear IDs.

## Migração e consequências

Preservar as 379 atividades antigas e mapear marcação por identidade em
nova chave de navegador; manter legado. Nenhum dia novo recebe conclusão
antiga. Não alterar código do estudante nem resets de SQLite. Aumentar a
carga e o denominador da trilha explicitamente. Manter SQL descobrível por
catálogo estável independentemente de comentários no código do aluno.

Testar cobertura da matriz, ordem de pré-requisitos, migração e consistência
dos documentos gerados. Validar navegação Matriz → Roteiro → Unidade.
