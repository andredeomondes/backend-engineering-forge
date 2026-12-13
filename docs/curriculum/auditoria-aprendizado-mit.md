# Auditoria do ForgeOS com base no MIT

Revisão de 11 de dezembro de 2026. Escopo: início da trilha, prática de
TypeScript e uso de IA para aprender engenharia de software.

## Veredito

O Forge já tinha exercícios, testes, três níveis de dica e uma proposta de
verificação independente. O problema era a ordem. O plano começava por várias
frentes antes da primeira entrega, e o painel mostrava debugging como tópico
posterior. O contrato também deixava para o aluno traduzir as regras gerais de
IA em decisões durante cada missão. O primeiro ciclo agora é um fluxo pequeno
do TicketAtlas em TypeScript, com seis missões e evidência observável de domínio.

## O que as fontes do MIT sustentam

| Fonte | Evidência | Aplicação no Forge |
| --- | --- | --- |
| 6.100, segundo semestre de 2026 | A turma pode discutir conceitos com IA e pedir exemplos. A solução do exercício deve ser pensada e escrita pelo estudante. | Começar com hipótese e tentativa. Pedir uma pergunta ou pista por vez. |
| 6.102, primeiro semestre de 2026 | TypeScript serve de exemplo para conceitos gerais. Verificação estática, testes, revisão e especificação aparecem no começo. O curso busca código confiável, compreensível e fácil de mudar. | Ensinar contrato, teste e leitura de erro no primeiro fluxo. Reusar os testes quando a implementação mudar. |
| Comissão de graduação, maio de 2026 | A proposta de Computação enfatiza comportamento de algoritmos, estruturas de dados, precisão na comunicação e fluência de leitura em uma linguagem geral. | Praticar o núcleo em TypeScript. Incorporar estruturas de dados e custo quando um caso do projeto pedir. |
| Orientação da governança acadêmica, setembro de 2026 | A orientação recomenda publicar a política de IA de cada disciplina, com propósito e limites explícitos. Os docentes definem a política da atividade. | Mostrar na própria missão o papel da IA, o motivo e a checagem de aprendizagem. |
| Teaching + Learning Lab, publicação de novembro de 2026 | Janet Rankin recomenda planejar a partir do que o estudante deve conseguir fazer e conferir se a avaliação ainda mede essa capacidade com IA disponível. | Definir a evidência antes de escolher o exercício. Usar um caso novo, uma correção ou uma explicação independente para verificar transferência. |

As fontes descrevem cursos, orientação de ensino e uma proposta curricular.
O recorte TypeScript, o TicketAtlas, as seis missões e a sequência abaixo são
decisões do Forge para o objetivo e a disponibilidade do estudante.

## Achados e mudanças aplicadas

| Achado antes da revisão | Mudança | Como verificar |
| --- | --- | --- |
| Ambiente, navegador e revisão isolada de JS ocupavam a frente do mapa. | `LV1` começa com a ponte de tipos básicos em `ts-01`, seguida do TicketAtlas em `ts-09`. | As duas práticas aparecem nessa ordem no explorador. |
| O marco inicial reunia framework, banco, rotas, migrations e mudança de estado. | Primeira entrega em memória, com um contrato HTTP pequeno. Express e Postgres entram na evolução. | Demonstrar POST válido, POST inválido e GET em sequência. |
| O aluno podia chegar ao selo com testes verdes sem descrever um diagnóstico. | A missão de debugging começa com um defeito real. Outra missão pede um teste que reconhece três filtros incorretos. | Comparar esperado e observado, registrar hipótese e explicar qual entrada separa o comportamento correto do errado. |
| O guia de IA era geral demais para orientar uma sessão. | A missão mostra tutoria, revisão ou prática independente, com instrução copiável quando a IA pode ajudar. | O estudante fornece sua tentativa e recebe uma pista ou pergunta que consegue investigar. |
| Cumprir uma lista de tópicos podia virar o objetivo da semana. | O planejamento passa a começar pela entrega e pela prova de aprendizagem. | Na sessão seguinte, mudar um requisito ou adicionar um caso de fronteira com a IA fechada. |

## Ciclo de estudo

1. Escreva o comportamento esperado e um caso de fronteira.
2. Rode um teste que falhe e leia a diferença entre esperado e observado.
3. Faça uma tentativa e formule uma hipótese. Use o depurador, o teste ou um
   log curto para checá-la. Na tutoria, peça uma pista após esse passo.
4. Rode o mesmo teste novamente. Revise a mudança e explique o que o teste
   observou. Na revisão com IA, peça perguntas sobre lacunas de evidência.
5. Em uma sessão posterior, mude uma condição ou corrija um caso vizinho com
   a IA fechada. Registre o que conseguiu prever, explicar e alterar.

Autocomplete de símbolos, documentação e o depurador fazem parte da prática.
As instruções de tutoria e o código inicial desta unidade foram preparados
com assistência de IA. A pessoa que estuda escreve a implementação e faz as
checagens de autonomia.

## Fontes primárias

- [MIT 6.100 · Informações e política de IA](https://introcomp.mit.edu/fall26/information)
- [MIT 6.102 · Ementa e sequência](https://web.mit.edu/6.102/www/sp26/) · [Objetivos da disciplina](https://web.mit.edu/6.102/www/sp26/general/)
- [MIT Task Force on the Undergraduate Academic Program · Relatório final, p. 37](https://gue.mit.edu/wp-content/uploads/2026/05/TFUAP-Final-Report-May-2026.pdf#page=37)
- [MIT Faculty Governance · Orientação de ensino de 3 de setembro de 2026](https://facultygovernance.mit.edu/node/2066)
- [MIT Provost · Entrevista com Janet Rankin, publicada no boletim de novembro](https://provost.mit.edu/updates/four-questions-on-ai-and-learning-with-janet-rankin-phd-89-teaching-learning-lab-director/)
