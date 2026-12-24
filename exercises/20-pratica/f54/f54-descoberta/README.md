# Exercício · Descoberta: ouvir o organizador e medir a dor

Escreva `priorizar(relatos)`, que transforma anotações em um ranking.

- Cada relato tem `{ quem, dor, vezesPorMes, minutos, evidencia }`, e `evidencia` é `"viu"`, `"contou"` ou `"achismo"`.
- `achismo` não entra na conta. Uma dor que só tem achismo vai para `hipoteses`, em ordem alfabética e sem repetir.
- Se a mesma pessoa citar a mesma dor duas vezes, vale só o relato de maior tempo total.
- `dor` é comparada sem diferença de maiúsculas nem de espaços nas pontas; no resultado, em minúsculas.
- Devolve `{ ranking, hipoteses }`. Cada linha do ranking: `{ dor, pessoas, horasPorMes, confianca }`, com horas somadas e uma casa decimal. `confianca` é `"alta"` se alguém viu, ou se 2 pessoas ou mais contaram; senão, `"baixa"`.
- Ordem: mais horas primeiro; empate em ordem alfabética.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f54-descoberta
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma pessoa animada que repete a mesma queixa cinco vezes deve pesar cinco vezes?
2. Agrupe com um `Map` de dor e, dentro dele, outro `Map` de pessoa.
3. Só calcule e arredonde as horas depois de somar os minutos de todo mundo.

## Leve para o projeto

Use com as anotações da sua conversa. As três primeiras dores entram no escopo da Plateia.
