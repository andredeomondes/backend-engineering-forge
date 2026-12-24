# Modelo de ameaças: achar o ataque antes de escrever o código

> **Pergunta central:** a IA escreveu a rota em dois minutos. Como você sabe o que ela esqueceu de proteger?

## Ideia central

Um **modelo de ameaças** é uma lista curta: o que vale a pena roubar ou estragar, por onde se chega lá e o que impede. Ele responde quatro perguntas: o que estamos construindo, o que pode dar errado, o que vamos fazer e se ficou bom.

Com agentes de código, isso virou a **sua** parte do trabalho. O agente protege o que você pediu. O que ninguém escreveu, ele não adivinha.

## Modelo mental

```mermaid
flowchart LR
  D[desenhe os fluxos] --> F{cruza fronteira?}
  F -->|não| OK[siga]
  F -->|sim| P[faça as 5 perguntas]
  P --> R[risco = chance x dano]
  R -->|4 ou mais| T[escreva um teste de ataque]
  R -->|menos| A[aceite por escrito]
```

## Na prática

**Fronteira** é o ponto onde o dado passa de quem você não controla para quem você controla: navegador para API, API para banco, texto do organizador para a IA.

Em cada fluxo que cruza, pergunte:

| Pergunta | Nome | Na plate.ia |
|---|---|---|
| alguém pode fingir ser outro? | falsificação | aviso de pagamento sem assinatura |
| alguém vê o que não é dele? | vazamento | trocar o número em `/orders/9` |
| alguém pode negar que fez? | repúdio | reembolso sem registro de quem deu |
| alguém pode usar demais? | abuso | mil perguntas à IA por minuto |
| um texto pode virar ordem? | injeção | regra do evento que manda segurar lugares |

Depois escreva a **matriz**: uma linha por rota, uma coluna por papel, e um status em cada casa. Casa vazia é decisão que ninguém tomou.

**Com o agente:** você escreve a matriz e os ataques. Ele escreve o código até os testes passarem. Outro agente lê o diff e procura o que faltou.

> [!ATENCAO]
> Pedir "faça de forma segura" não é requisito. "`RIVAL` recebe 404 em `GET /orders/:id`" é: dá para testar.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f42-modelo-ameacas/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f42-modelo-ameacas
```

## Erros comuns

- Listar 60 ameaças e não testar nenhuma.
- Deixar a mesma IA escrever o código e a lista de ataques.
- Esquecer que os trechos da busca vêm de gente de fora.

## Teste-se

1. O que é uma fronteira de confiança?
2. Por que uma casa vazia na matriz é um problema?
3. Quando um risco pode ficar sem teste?

## Para registrar no seu resumo

- Fronteira, cinco perguntas, risco, teste.
- Casa vazia na matriz é furo esperando acontecer.
- A IA escreve o código; o ataque quem escolhe sou eu.

## Gabarito

1. O ponto onde o dado passa de quem você não controla para o seu sistema, ou para uma parte com mais poder.
2. Porque alguém vai preencher sozinho, seja o agente ou o acaso, e ninguém vai notar.
3. Quando chance vezes dano é baixo e alguém aceitou por escrito, com data para rever.
