# Exercício · Arquitetura hexagonal (ports and adapters)

Escreva o caso de uso "escalar chamados parados" sem que ele conheça banco, relógio ou e-mail. Ele recebe **portas**:

- `chamados.abertos()` devolve `[{ id, title, updatedAt }]`;
- `relogio.agora()` devolve milissegundos;
- `avisos.escalar(id, horasParado)`.

`criarEscalador(portas)` devolve uma função que escala os chamados parados há **24 horas ou mais**, do mais antigo para o mais novo, com horas arredondadas para baixo. Ela devolve os ids escalados.

Depois escreva `chamadosEmMemoria(lista)`, um adaptador para a primeira porta. Ele devolve cópias: mexer no resultado não altera o que está guardado.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f11-hexagonal
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que o teste precisa controlar para não esperar 24 horas de verdade?
2. O caso de uso nunca chama `Date.now()`: pergunta à porta.
3. Filtre, ordene por `updatedAt` e chame o aviso um por vez.

## Leve para o projeto

No TicketAtlas, o adaptador em memória vira o do PostgreSQL, e o caso de uso não muda.
