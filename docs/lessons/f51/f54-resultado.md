# Resultado: antes e depois, com o tamanho da amostra

> **Pergunta central:** como mostro que o projeto ajudou alguém, sem exagerar?

## Ideia central

O projeto termina quando você mostra o **resultado**, não quando o código roda. É a parte que quase ninguém faz e que mais pesa numa conversa de emprego: "a conferência na porta caiu de 42 para 11 minutos, em 3 eventos".

O número vem com o **tamanho da amostra** e com o que ele não prova. Três eventos mostram direção, não certeza. Dizer isso aumenta a confiança em você.

## Modelo mental

```mermaid
flowchart LR
  E[escopo: hoje é X] --> M1[medir antes]
  M1 --> U[usar em eventos reais]
  U --> M2[medir do mesmo jeito]
  M2 --> R[diferença, amostra e limites]
  R --> D{decisão: seguir, mudar ou parar}
```

## Na prática

**Página de resultado, em cinco linhas:**

1. **Problema:** conferir a lista na porta atrasava o começo.
2. **O que mudou:** ingresso com QR code e leitura no celular.
3. **Número:** mediana de 42 para 11 minutos (3 eventos antes, 3 depois).
4. **Limite:** eventos pequenos, até 60 pessoas; a internet caiu em um deles.
5. **Próximo passo:** leitura sem internet.

- **Use a mediana.** Um evento em que tudo deu errado puxa a média para cima.
- **Meça antes e depois do mesmo jeito**, com a mesma pessoa e o mesmo relógio, se der.
- **Conte também o que piorou.** Se a compra ficou mais lenta, diga.
- **Dinheiro e tempo da pessoa** importam mais que linhas de código.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f54-resultado/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f54-resultado
```

## Erros comuns

- "Melhorou 300%" sem dizer de quanto para quanto.
- Escolher só o melhor evento.
- Lembrar de medir o "antes" quando já é tarde.

## Teste-se

1. Por que mediana, e não média?
2. O que acompanha todo número?
3. Quando medir o "antes"?

## Para registrar no seu resumo

- Antes e depois, medidos igual.
- Mediana, amostra e limite.
- Conte o que piorou.

## Gabarito

1. Porque um caso extremo distorce a média.
2. O tamanho da amostra e o que ele não prova.
3. Antes de entregar qualquer coisa, na descoberta.
