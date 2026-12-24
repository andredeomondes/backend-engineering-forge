# Domínio por evidência e modos de prática

Complementa o [ADR 0009](../adr/0009-sete-niveis-c-ts-python.md) e a
[definição de níveis](definicao-de-niveis.md). **Estado: modelo definido; a
persistência no SQLite é a próxima etapa** (ver [diagnóstico](diagnostico-reformulacao.md)).

## Domínio (0–5)

| Nível | Nome | Evidência mínima |
| --- | --- | --- |
| 0 | Não estudado | Nenhuma |
| 1 | Reconhecer | Explica o conceito (reflexão ou revisão acertada) |
| 2 | Aplicar com orientação | Missão feita com dica, documentação ou ajuda |
| 3 | Aplicar independentemente | Teste verde sem dica e sem solução, em exercício inédito |
| 4 | Investigar e avaliar | Acha e corrige bug, faz code review ou compara soluções |
| 5 | Projetar e ensinar | Decide arquitetura com trade-offs e explica a outra pessoa |

Completar exercícios simples nunca passa do nível 2. Níveis 4 e 5 exigem
evidência de `assessments/` (debugging, code review, system design, explicação).

## Métricas separadas

| Métrica | O que mede | Fonte |
| --- | --- | --- |
| Progresso curricular | Itens e unidades marcados | `topic_checks`, `unit_progress` |
| Autonomia | Maior nível de dica revelado | `hint_reveals` |
| Domínio | Nível 0–5 por competência, com evidência | a criar |
| Retenção | Revisões em 2, 7 e 30 dias acertadas | `reviews` |
| Projetos | Entregas com critérios de aceitação | `project_progress` |
| Experiência prática | Sessões em projetos reais | `study_sessions` |

Conteúdo planejado, disponível, em desenvolvimento, iniciado, concluído e
dominado são estados diferentes: marcar "concluído" não implica domínio.

## Modos de prática

| Modo | Regra | Treina |
| --- | --- | --- |
| Manual | Sem IA gerando solução; só explicação e dicas progressivas | Raciocínio, autonomia, fundamentos |
| AI-Assisted | Agente executa a partir de uma spec; o estudante valida | Requisitos, contexto, critérios de aceitação, revisão de diff, testes |
| AI Review | Recebe código de IA ou defeituoso de propósito | Bugs, vulnerabilidades, arquitetura, requisitos violados, testes independentes |

Distribuição de referência por etapa, com os critérios que liberam cada uso, em
[Programar com agentes](../plano-reorg/03-agentes.md). Conceito novo é sempre Manual.

## Modalidades de aprendizado por módulo

Learn, Practice, Debug, Build, Review, Challenge, Explain e Retain se
distribuem pelo módulo e pelo projeto; nenhuma unidade pequena precisa de todas.
