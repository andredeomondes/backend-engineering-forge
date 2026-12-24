# Testes de carga, stress, spike e soak

> **Pergunta central:** quanta gente o sistema aguenta, e o que quebra primeiro?

## Ideia central

Teste de carga responde três coisas: **o resultado continua certo**, **continua rápido** e **onde está o limite**. A primeira vale mais. Vender a mesma cadeira duas vezes em 20 ms é pior do que recusar em 2 s.

Quatro formas de carga acham defeitos diferentes. O dia normal mostra se a meta é cumprida. O pico mostra a abertura da venda. O limite sobe até quebrar. A resistência dura uma hora e acha vazamento de memória e de conexão.

## Modelo mental

```mermaid
flowchart LR
  F["fumaça: o roteiro funciona?"] --> D["disputa: o resultado fica certo?"]
  D --> C["dia normal: cumpre a meta?"]
  C --> P["pico: aguenta a abertura?"]
  P --> L["limite: o que quebra primeiro?"]
  L --> R["resistência: piora com o tempo?"]
```

## Na prática

| Olhe | Por quê |
|---|---|
| p95 e p99 | a média esconde quem esperou 5 s |
| erros de verdade | 5xx e tempo esgotado; o 409 de quem perdeu a cadeira é resposta certa |
| pedidos que nem saíram | a API não acompanhou o ritmo |
| conexões do banco | costuma ser o primeiro limite de uma API pequena |

**Ritmo ou pessoas?** Com número fixo de pessoas, quem espera uma resposta lenta para de pedir, e a carga cai bem na hora em que a API sofre. O número fica bonito e mente. Para o dia normal e o pico, fixe o **ritmo**: tantos pedidos por segundo, respondendo ou não. Para a disputa, fixe as pessoas.

**p95 na mão:** ponha os tempos em ordem e pegue a posição `teto(0,95 × quantidade)`. Com 20 tempos, é o 19º.

**Achou o limite?** Olhe CPU, conexões e fila no mesmo minuto. Mude **uma** coisa e rode de novo.

> [!ATENCAO]
> Rode só contra a sua API, e com o provedor de IA falso. Carga em sistema dos outros é ataque, e em IA de verdade é conta alta.

Os roteiros prontos da plate.ia estão em `projects/24-plateia/carga/`.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f13-testes-carga/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f13-testes-carga
```

## Erros comuns

- Contar o 409 da disputa como erro.
- Gerar a carga na mesma máquina da API e medir a disputa pela CPU.
- Publicar o número sem dizer máquina, duração e versão.
- Juntar p95 de várias máquinas fazendo a média deles.

## Teste-se

1. Por que o 409 não conta como erro na disputa?
2. Que defeito só a resistência acha?
3. Por que fixar o ritmo, e não as pessoas, no dia normal?

## Para registrar no seu resumo

- Certo, rápido, limite, nesta ordem.
- p95 e erros, com máquina e versão ao lado.
- Uma mudança por vez, com antes e depois.

## Gabarito

1. A cadeira já tinha dono, e recusar é o comportamento certo. Erro seria aceitar os dois.
2. O que acumula devagar: memória, conexão aberta, arquivo e fila que nunca esvazia.
3. Porque pessoas esperando pedem menos, e a carga cai junto com a API.
