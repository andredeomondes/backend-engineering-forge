# 0015 · Segurança e red team com IA na plate.ia

**Status:** aceito em 24/12/2026. Ajusta o [ADR 0014](0014-foco-na-plate-ia.md).

## Contexto

A plate.ia será construída com Claude Code e Codex. O guia pedia "10 ataques testados" sem dizer quais, e a trilha não tinha
modelo de ameaças, SSRF, red team nem a conversa com o time de segurança do cliente, que faz parte do trabalho de FDE.

## Decisão

1. **Ataque vira teste.** `aceite/seguranca.test.ts` tem 14 testes, ligados por versão, e o agente não pode editá-los.
2. **IA cria, código julga.** O red team tem 19 ataques e 5 pedidos normais. Claude e Codex criam outros, em sessão separada.
3. **Entrar com a empresa (OIDC)** passa a fazer parte da v5, com segundo fator para admin.
4. **Quatro aulas com exercício:** `f42-modelo-ameacas`, `f42-ssrf-upload`, `f49-red-team` e `f55-seguranca-cliente`.
5. A plate.ia passa de 80 h para 82 h, e a trilha, de 251 h para 257 h.

## Consequências

- `f35-integracao-externa` e `f10-aws-iam-vpc` continuam opcionais. O que a plate.ia precisa de SSO está na aula nova.
- Ficam de fora: teste de invasão profissional, SAML por dentro e certificação.
- Zero ataques vencendo não prova segurança. O relatório diz o que não foi testado.
