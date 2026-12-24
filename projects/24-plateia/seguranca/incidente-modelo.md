# Quando algo dá errado

Ensaie uma vez antes de precisar. Anote os horários de verdade.

| Passo | O que fazer | Meta |
|---|---|---|
| 1 · Conter | desligar a parte afetada: tool, chave ou rota. A compra continua | 15 min |
| 2 · Guardar | copiar logs, `traceId` e auditoria antes de mexer | 30 min |
| 3 · Medir | quem foi afetado, quais dados, desde quando | no mesmo dia |
| 4 · Avisar | quem responde pelo evento e, com dado pessoal em risco, quem cuida da LGPD | sem esperar a causa |
| 5 · Corrigir | trocar segredo, encerrar sessões, publicar a correção | conforme o caso |
| 6 · Aprender | um teste que falharia naquele dia, e uma página sem culpados | 5 dias |

**Prazo legal:** a [Resolução 15/2024 da ANPD](https://www.normasbrasil.com.br/norma/?id=458235) dá 3 dias úteis, a partir de
saber que o incidente atingiu dados pessoais, para avisar a ANPD e as pessoas, quando há risco ou dano relevante. Quem decide é
quem responde pelos dados, com apoio jurídico. O seu papel é entregar os fatos rápido. Confira se a regra ainda vale.

## Os quatro ensaios

1. **Chave da IA no Git.** Revogue primeiro, apague do histórico depois. Quem já copiou continua com ela.
2. **Assistente mostrou dado de outra pessoa.** Desligue a tool, ache as conversas pelo `traceId`, crie o caso no red team.
3. **Dependência com falha grave.** Ache onde ela é usada, atualize ou troque, publique.
4. **Sessão de admin roubada.** Encerre todas, leia a auditoria daquele `actorId`, desfaça o que ele mudou.

## Registro

| Hora | O que vimos | O que fizemos | Quem |
|---|---|---|---|
| | | | |

**Causa:** · **Quem foi afetado:** · **O que demorou:** · **Teste criado:**
