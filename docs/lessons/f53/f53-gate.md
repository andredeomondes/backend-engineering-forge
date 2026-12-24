# Gate do Bloco 2: refazer uma rota sem IA

> **Pergunta central:** você consegue reconstruir a parte central da sua API, sozinho e sob tempo, e explicar cada decisão?

## Ideia central

Um gate não mede memória. Ele mostra se o conhecimento é seu ou se estava emprestado do material, do exemplo ou da IA. Refazer algo já feito, com o relógio andando, revela exatamente onde você ainda depende de consulta.

Falhar aqui é informação barata. O ponto que travou vira o plano da semana seguinte, e o gate se repete depois.

## Modelo mental

```mermaid
flowchart LR
  A[API publicada e testes em ambiente limpo] --> B[Rota refeita em 45 min, sem IA]
  B --> C[Defesa de 5 minutos gravada]
  C --> D{Travou onde?}
  D -->|em nada| E[Bloco 3]
  D -->|num tema| F[Uma semana manual naquele tema]
  F --> B
```

## Na prática

**Roteiro da defesa, em 5 minutos:**

1. O problema e quem usa (30 s).
2. O caminho de um `POST`, do navegador ao banco (90 s).
3. Uma decisão com a alternativa que você recusou (60 s).
4. Um defeito que você encontrou e o teste que o protege (60 s).
5. O que falta e o que você mediria a seguir (60 s).

Grave a tela ou a voz e ouça. Marque cada "eu acho que" e cada "funciona porque funciona": ali está o que estudar.

**Critérios da etapa:** a API responde no endereço público, os testes passam num clone novo e a reserva de lugar foi refeita em até 45 minutos.

> [!DICA]
> Se travar 10 minutos, escreva o que você esperava, o que aconteceu e siga para outro critério. Isso também é evidência.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f53/f53-gate/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f53-gate
```

## Erros comuns

- Reler o código antigo uma hora antes.
- Decorar a defesa em vez de explicar.
- Pular o gate porque "já funciona".

## Teste-se

1. O que o gate mede?
2. O que fazer quando trava?
3. Que evidência fica guardada?

## Para registrar no seu resumo

- Tempo, testes e onde travei.
- A decisão que defendi e a alternativa.
- O plano para o que faltou.

## Gabarito

1. Se você reconstrói e explica sem apoio, não se decorou.
2. Registrar o ponto, praticar uma semana só naquele tema e repetir.
3. O tempo, os testes verdes e a gravação ou a nota da defesa.
