# Exercício · Desenhos: API com carga calculada e encurtador de URL

Antes de desenhar, faça a **conta**. Escreva as funções que você vai usar nos dois enunciados da aula.

- `porSegundoNoPico({ porDia, fatia, horas })`: fatia do dia que cai em algumas horas. Exemplo: metade do dia em 2 horas.
- `armazenamentoGB({ itensPorMes, bytesPorItem, anos })`: em gigabytes de 10⁹ bytes.
- `tamanhoDoCodigo({ itens, alfabeto, folga })`: menor quantidade de caracteres em que as combinações são pelo menos `folga` vezes o total de itens.
- `minutosForaPorMes(disponibilidade)`: mês de 30 dias; `0.999` dá 43,2.

Depois use as funções com os números da aula, escreva os resultados no quadro da aba **Mapa mental** e faça os dois desenhos. O quadro já vem com um modelo para preencher.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f53-desenhos
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quantos segundos tem uma hora? Qual unidade sai de cada multiplicação?
2. Escreva a unidade ao lado de cada número. Se elas não se cancelarem, a conta está errada.
3. Para o código, aumente o tamanho de um em um até `alfabeto ** tamanho >= itens * folga`.

## Leve para o projeto

Os resultados entram no ADR de arquitetura da Plateia.
