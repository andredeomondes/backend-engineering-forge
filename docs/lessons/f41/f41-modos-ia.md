# Manual, com assistência e em revisão: três modos de usar IA

> **Pergunta central:** para esta tarefa, eu escrevo, eu oriento ou eu reviso?

## Ideia central

Usar IA não é ligado ou desligado. São três modos, e cada um treina uma coisa. No **Manual**, você escreve, e a IA no máximo explica. No **Assistido**, você escreve a spec, e o agente implementa. Em **Revisão**, você recebe código pronto e procura o que está errado.

A escolha depende de duas perguntas: **já fiz isso sozinho?** e **quanto custa errar?** Conceito novo é sempre manual, mesmo com prazo apertado: é ali que você aprende a reprovar.

## Modelo mental

```mermaid
flowchart TB
  A{"já fiz sozinho e sei explicar?"} -->|não| M[Manual]
  A -->|sim| B{"errar custa caro? dinheiro, acesso, dados"}
  B -->|sim| R["Assistido + revisão de outro agente + teste seu"]
  B -->|não| S[Assistido, com diff pequeno]
  S --> T{"expliquei o diff em 5 linhas?"}
  R --> T
  T -->|não| M
  T -->|sim| I[integra]
```

## Na prática

| Tarefa de hoje | Modo | Por quê |
|---|---|---|
| primeira transação com trava | Manual | conceito novo |
| quinta tela de listagem | Assistido | já domina, e errar é barato |
| regra de estorno | Assistido, com teste seu e segunda revisão | errar custa dinheiro |
| migration em produção | você decide cada passo | difícil de desfazer |

**Sinais de dependência**, e o que fazer:

- Não explica o diff: não integre e reescreva a parte central.
- Pediu correção sem ler o erro: 15 minutos de hipótese própria antes.
- Aceitou tudo nas últimas entregas: a próxima revisão terá defeitos plantados.

**Meça.** Anote em cada tarefa: modo, tempo, retrabalho e se você explicou. Em um mês, os números mostram onde a IA ajudou e onde só pareceu ajudar.

> [!DICA]
> A cada quatro semanas, refaça uma função recente sem IA, em 45 minutos. É o jeito mais honesto de saber se o conhecimento ficou.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f41-modos-ia/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-modos-ia
```

## Erros comuns

- Usar o modo assistido porque está com pressa, em algo que nunca fez.
- Medir produtividade por linhas geradas.
- Pular a explicação do diff porque os testes passaram.

## Teste-se

1. Quais duas perguntas definem o modo?
2. Por que conceito novo é manual?
3. O que anotar em cada tarefa?

## Para registrar no seu resumo

- Já fiz? Custa caro?
- Explicar antes de integrar.
- Medir retrabalho, não linhas.

## Gabarito

1. Se você já fez aquilo sozinho e quanto custa errar.
2. Porque só quem fez sabe reprovar o que o agente entrega.
3. Modo, tempo, retrabalho e se conseguiu explicar o diff.
