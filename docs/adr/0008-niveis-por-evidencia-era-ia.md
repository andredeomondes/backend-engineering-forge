# ADR 0008 — Níveis por evidência na era da IA (Júnior → Sênior)

- Status: aceita
- Data: 2026-12-06
- Ajusta: [ADR 0003](0003-competency-levels-and-gcp.md) (os cinco níveis de
  competência dão lugar a três níveis de carreira)
- Complementa: [ADR 0007](0007-ai-engineer-ts-python.md)
- Definição: [definicao-de-niveis.md](../curriculum/definicao-de-niveis.md)
- Auditoria de origem: [trilha-audit.md](../curriculum/trilha-audit.md)

## Contexto

O ADR 0007 mudou o alvo para AI Engineer e FDE, mas os critérios de nível
continuaram os da trilha Java-first: `competency-levels.md` planejava 65% do
tempo em Java/Spring, GCP, Jenkins e Keycloak, e a "Definição de Pronto de
Pleno" citada em `SKILLS_MATRIX.md` nunca foi escrita. Sem um alvo observável,
a trilha vira "estudar tudo".

Além disso, agentes de código tornaram barato escrever código. O valor de
mercado migrou para especificar, verificar, revisar, depurar, arquitetar e
comunicar. O estudante quer um caminho plausível até Sênior que reflita isso.

## Decisão

1. **Três níveis de carreira** — Júnior, Pleno e Sênior — definidos por
   evidência observável em 11 eixos (especificar, construir com IA, verificar,
   ler e revisar, depurar e operar, sistemas de IA, backend e dados, cloud,
   segurança, cliente/FDE, comunicar e liderar). Fonte:
   [definicao-de-niveis.md](../curriculum/definicao-de-niveis.md).
2. **Mapa para a trilha:** Júnior em `lv1`–`lv2`, Pleno em `lv3`–`lv5`,
   Sênior em `lv6` mais trabalho real. `lv7` continua opcional.
3. **Código à mão como instrumento de julgamento, não de produção:**
   - aprendendo um conceito: primeira tentativa sem IA; IA só como tutor;
   - construindo projeto: IA gera, o estudante especifica antes e verifica
     depois com teste independente;
   - gate e defesa: sem IA (explicar, alterar requisito, depurar ao vivo);
   - DSA e entrevista: à mão.
4. **Competência ≠ título.** A trilha constrói competência; o título depende de
   experiência real. A busca de vaga começa na Estação 2 e a trilha segue junto
   com o trabalho.
5. **Gate de nível** = gate do painel (inalterado) + um cenário de
   `assessments/` por estação (debugging, code review, system design, mock
   interview).

## Consequências

- `competency-levels.md` é reescrito sobre os três níveis; `SKILLS_MATRIX.md`
  e `trilha.json` são corrigidos em seguida (itens P2 e L/I da auditoria).
- Pastas de `assessments/` passam a receber cenários, uma estação por vez.
- O gate do painel e os IDs existentes não mudam.
- As datas de candidatura do ADR 0007 continuam valendo.

## Alternativas rejeitadas

- **Manter os cinco níveis do ADR 0003:** estavam ancorados em Java/Spring e
  GCP e não mediam uso de IA.
- **Abandonar código à mão:** reduz a capacidade de revisar e depurar o que a
  IA gera, e entrevistas ainda cobram live coding.
- **Definir só Pleno:** deixaria o Horizonte 2 (`lv6`) sem critério de chegada.
