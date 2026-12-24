# Cache de IA: exato, de prompt e semântico, sem resposta velha

> **Pergunta central:** como pago menos por perguntas repetidas sem responder errado?

## Ideia central

São três caches com o mesmo nome. O **de prompt** fica no provedor: a parte repetida do prompt custa menos, e a resposta continua sendo gerada. O **exato** é seu: a mesma pergunta devolve a resposta guardada. O **semântico** também é seu, mas aceita pergunta **parecida**.

O semântico é o mais perigoso. "Pode levar criança?" e "Não pode levar criança?" são quase iguais como vetor e pedem cuidado. Ele só serve para dúvida pública, com limite alto e validade curta.

## Modelo mental

```mermaid
flowchart TD
  P[pergunta] --> U{pública e sem dado que muda?}
  U -->|não| B[consulta o banco e o modelo]
  U -->|sim| E{igual a uma guardada?}
  E -->|sim| R[resposta guardada]
  E -->|não| S{parecida, acima do limite?}
  S -->|sim| R
  S -->|não| M[modelo] --> G[guarda com evento e versão]
```

## Na prática

| Cache | Economiza | Risco | Na plate.ia |
|---|---|---|---|
| de prompt | parte da entrada | quase nenhum | v2, sempre |
| exato | a chamada inteira | resposta velha | v3 |
| semântico | a chamada inteira | pergunta trocada | v4, se a medida aprovar |

1. **A chave tem o evento e a versão** das regras. O organizador mudou o texto? A versão sobe, e o cache antigo deixa de valer.
2. **Nunca guarde** lugar livre, preço, pedido nem nada da pessoa.
3. **Não guarde abstenção nem erro.** "Não encontrei" de hoje pode ter resposta amanhã.
4. **Escolha o limite com dados**: pares de perguntas iguais e diferentes, e conte as trocas erradas.
5. **Para o cache de prompt funcionar**, deixe o que não muda no começo do prompt e a pergunta no fim.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f55/f55-cache-semantico/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f55-cache-semantico
```

## Erros comuns

- Um cache só para todos os eventos.
- Limite baixo para "acertar mais".
- Contar economia sem contar resposta errada.

## Teste-se

1. O cache de prompt guarda a resposta?
2. Por que a versão entra na chave?
3. Qual o risco do cache semântico?

## Para registrar no seu resumo

- Prompt, exato e semântico são coisas diferentes.
- Só dúvida pública.
- Medir economia e erro juntos.

## Gabarito

1. Não. Ele barateia a parte repetida da entrada; a resposta é gerada de novo.
2. Para uma regra nova invalidar as respostas antigas.
3. Responder a uma pergunta parecida, mas diferente.
