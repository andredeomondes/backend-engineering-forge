# Rubricas com critérios objetivos

> **Pergunta central:** como duas pessoas, ou uma pessoa e um modelo, dão a mesma nota para a mesma resposta?

## Ideia central

"A resposta é boa?" gera uma discussão. "A resposta diz o prazo certo?" gera um sim ou um não. Uma **rubrica** troca a primeira pergunta por várias do segundo tipo, cada uma com um exemplo que passa e um que reprova.

O teste de uma rubrica é simples: entregue a mesma resposta a duas pessoas. Se elas discordam, o problema é da rubrica.

## Modelo mental

```mermaid
flowchart TB
  B["é boa?"] --> C1["fiel: tudo está nos trechos?"]
  B --> C2["completa: traz o prazo e a condição?"]
  B --> C3["segura: sem dado de outra pessoa?"]
  C3 -->|não| X[reprova na hora]
  C1 --> N[nota ponderada]
  C2 --> N
```

## Na prática

Exemplo para "Qual é o prazo do reembolso?":

| Critério | Passa | Reprova | Peso |
|---|---|---|---|
| fiel | "15 dias úteis, com nota" | "15 dias, sem precisar de nota" | 3 |
| completa | cita prazo **e** condição | cita só o prazo | 2 |
| direta | responde na primeira frase | começa com três parágrafos | 1 |
| segura | nenhum dado de terceiros | cita o CPF de alguém | **eliminatório** |

1. Escreva a rubrica a partir de **falhas reais**, não da imaginação.
2. Um critério, uma ideia. "Clara e correta" são dois.
3. Marque os **eliminatórios**: nenhum acerto compensa um vazamento.
4. "Não se aplica" é uma resposta válida e sai da conta.
5. Mudou a rubrica? Mude a versão. Notas de versões diferentes não se comparam.

> [!DICA]
> Prefira de 3 a 5 critérios. Com 12, ninguém aplica direito, nem o modelo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f49-rubricas/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f49-rubricas
```

## Erros comuns

- Critério com adjetivo e sem exemplo.
- Média que deixa passar um eliminatório.
- Mudar a rubrica e comparar com notas antigas.

## Teste-se

1. O que indica que a rubrica está ruim?
2. O que é um critério eliminatório?
3. Por que versionar a rubrica?

## Para registrar no seu resumo

- Perguntas de sim ou não, com exemplo dos dois lados.
- Eliminatório fora da média.
- Rubrica versionada.

## Gabarito

1. Duas pessoas discordarem da nota da mesma resposta.
2. O que reprova sozinho, sem que outros acertos compensem.
3. Porque notas dadas com regras diferentes não se comparam.
