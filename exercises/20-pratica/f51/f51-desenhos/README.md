# Exercício · Desenhos: agente com permissões e chat em tempo real

Faça a conta e escreva as duas regras que sustentam os desenhos.

- `cargaDoChat({ conectados, porMinuto, mediaParticipantes, porServidor })`: `{ mensagensPorSegundo, entregasPorSegundo, servidores }`. Cada mensagem vai para os **outros** participantes. Some **um** servidor de reserva.
- `esperaParaReconectar(tentativa, sorteio)`: base de 1 s dobrando a cada tentativa (a primeira é 1), com teto de 30 s. Multiplique por `sorteio`, de 0 a 1, para espalhar.
- `oQuePerdi(mensagens, ultima)`: `mensagens` tem `{ seq, id }`, em qualquer ordem e com repetidas. Devolve `{ novas, buraco }`: as com `seq` maior que `ultima`, em ordem e sem repetir, **até** o primeiro número que falta. `buraco` é esse número, ou `null`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f51-desenhos
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se chegaram a 42 e a 44, o que a tela mostra?
2. Participantes menos um, porque quem enviou já tem a mensagem.
3. Avance um contador a partir de `ultima + 1` e pare quando o `Map` não tiver o número.

## Leve para o projeto

A regra do buraco também serve para ler eventos em ordem no Kafka.
