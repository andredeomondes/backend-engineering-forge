# Exercício · Desenhos: pico de chamados com fila e rate limiter

Faça a conta dos dois desenhos.

- `capacidadePorMinuto({ workers, segundosPorJob, limiteProvedor })`: o menor entre o que os workers fazem e o que o provedor aceita.
- `workersUteis({ segundosPorJob, limiteProvedor })`: menor número de workers que atinge o limite do provedor.
- `minutosParaEsvaziar({ naFila, chegadaPorMinuto, capacidade })`: tempo até zerar. Se a capacidade não vence a chegada, devolve `Infinity`.
- `filaNoFimDoPico({ chegadaPorMinuto, minutos, capacidade })`: quanto sobrou; nunca negativo.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f47-desenhos
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Depois do pico, os workers trabalham para a fila antiga ou para o que continua chegando?
2. O que esvazia a fila é a **diferença** entre capacidade e chegada.
3. Um worker de 6 segundos faz 10 jobs por minuto.

## Leve para o projeto

Escreva no ADR qual é o gargalo do seu sistema hoje.
