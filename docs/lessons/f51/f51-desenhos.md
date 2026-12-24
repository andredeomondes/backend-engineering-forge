# Desenhos do Bloco 4: agente com permissões e chat em tempo real

> **Pergunta central:** onde ficam as barreiras num sistema em que parte das decisões é de um modelo, e como milhares de conexões abertas conversam entre si?

## Ideia central

No desenho do agente, a pergunta de quem avalia é uma só: "e se o modelo decidir errado?". Seu desenho precisa mostrar **onde** isso é barrado, com uma caixa que não depende do modelo.

No chat, o desafio é o **estado**: cada pessoa está presa a um servidor por uma conexão aberta. Uma mensagem de Ana, no servidor 1, precisa achar Bia, no servidor 7, e não pode sumir se Bia estiver sem sinal.

## Modelo mental

```mermaid
flowchart LR
  A[Ana] <-->|WebSocket| S1[servidor 1]
  B[Bia] <-->|WebSocket| S7[servidor 7]
  S1 --> D[(mensagens · fonte da verdade)]
  S1 --> P[[canal entre servidores]]
  P --> S7
  B -.reconectou: o que perdi desde a 41?.-> D
```

## Na prática

### Desenho 1 · Agente com permissões

**Enunciado:** o agente da central de chamados lê guias e chamados, propõe mudança de status e estorno. 500 conversas por dia, até 8 passos cada.

- Nenhuma escrita acontece sem aprovação de uma pessoa com o papel certo.
- Um texto malicioso num chamado não muda essa regra.
- Dá para responder: "quem aprovou, o que viu e o que foi executado?".
- Um processo que cai no meio continua depois, sem repetir efeito.

**Entregue:** o caminho de uma proposta, até a execução; onde ficam identidade, política e auditoria; o que o agente **não** consegue alcançar; e o custo por dia.

### Desenho 2 · Chat em tempo real

**Enunciado:** 100.000 pessoas conectadas, conversas de 2 a 200 participantes, 3 mensagens por pessoa por minuto no pico.

- Entrega em até 500 ms para quem está conectado.
- A mensagem enviada não se perde, e a ordem é a mesma para todos na conversa.
- Quem volta depois de uma hora recebe o que faltou.

**Entregue:** a conta de conexões por servidor e de entregas por segundo; como uma mensagem acha os destinatários; de onde vem a ordem; o que acontece quando um servidor cai com 10.000 conexões; e como evitar que todas reconectem no mesmo segundo.

Use o mesmo roteiro: requisitos, conta, desenho, falhas e três justificativas.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f51-desenhos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f51-desenhos
```

## Erros comuns

- Escrever "o modelo confere a permissão".
- Usar o relógio de cada celular para ordenar as mensagens.
- Guardar a mensagem só no canal entre servidores.

## Teste-se

1. O que o desenho do agente precisa mostrar?
2. De onde vem a ordem das mensagens?
3. Como evitar que todos reconectem juntos?

## Para registrar no seu resumo

- Barreira fora do modelo.
- Banco é a verdade; o canal só avisa.
- Número de sequência por conversa.

## Gabarito

1. Onde uma decisão errada do modelo é barrada, sem depender dele.
2. De um número crescente por conversa, dado pelo servidor.
3. Com espera crescente e uma parte aleatória.
