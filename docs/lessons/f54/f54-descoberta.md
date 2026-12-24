# Descoberta: ouvir o organizador e medir a dor

> **Pergunta central:** como descubro o que vale construir antes de escrever a primeira linha?

## Ideia central

Quem encomenda um sistema costuma pedir uma **solução** ("quero um aplicativo"). O seu trabalho é achar a **dor**: o que a pessoa faz hoje, quanto tempo gasta e o que dá errado. O engenheiro que trabalha junto do cliente, o **FDE**, começa sempre por aqui.

A regra é simples: pergunte sobre o **passado**, não sobre o futuro. "Você usaria isso?" gera elogio. "Me mostra como você vendeu os ingressos do último evento" gera fato.

## Modelo mental

```mermaid
flowchart LR
  P[pedido: quero um app] --> C[conversa sobre o último evento]
  C --> F{alguém viu ou só acha?}
  F -->|viu ou viveu| D[dor com horas por mês]
  F -->|só acha| A[anota para conferir]
  D --> R[ranking das dores]
```

## Na prática

Um roteiro de 30 minutos para o organizador de eventos:

1. Como foi o último evento? Conte do começo ao fim.
2. Onde você anota quem reservou? Posso ver a planilha?
3. O que deu errado? Quantas vezes aconteceu?
4. Quanto tempo isso tomou? Quem mais sofre com isso?
5. O que você já tentou para resolver?

| Tipo de evidência | Exemplo | Quanto vale |
|---|---|---|
| você viu | a planilha com duas pessoas na mesma cadeira | muito |
| a pessoa contou um caso | "em outubro vendi o lugar 12 duas vezes" | bastante |
| achismo | "todo mundo ia adorar um chat" | nada, por enquanto |

> [!PRATICA]
> Peça licença para anotar e não grave sem autorização. Nome, telefone e dados dos clientes dele não entram no seu repositório.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f54/f54-descoberta/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f54-descoberta
```

## Erros comuns

- Apresentar a sua ideia antes de ouvir.
- Contar elogio como evidência.
- Ouvir uma pessoa só e achar que conhece o problema.

## Teste-se

1. Por que perguntar sobre o último evento?
2. O que fazer com "todo mundo ia adorar"?
3. Como comparar duas dores?

## Para registrar no seu resumo

- Dor antes de solução.
- Fato visto vale mais que opinião.
- Horas por mês permitem comparar.

## Gabarito

1. Porque o passado traz fatos, e perguntas sobre o futuro trazem opinião.
2. Anotar como hipótese e procurar um caso real antes de construir.
3. Pelas horas por mês e por quantas pessoas sofrem com elas.
