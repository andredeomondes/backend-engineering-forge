# Desenhos do Bloco 3: pico com fila e rate limiter

> **Pergunta central:** como um sistema atravessa um pico sem cair, e como você prova com números que a fila vai esvaziar?

## Ideia central

Uma fila não aumenta a capacidade. Ela **troca erro por espera**: o trabalho que não cabe agora fica guardado e é feito depois. Isso só funciona se, passado o pico, você processa mais rápido do que chega. Senão a fila cresce para sempre.

O rate limiter faz o contrário: **recusa** o excesso na porta, para proteger o resto. Um sistema maduro usa os dois, e o desenho mostra onde fica cada um e o que o usuário vê em cada caso.

## Modelo mental

```mermaid
flowchart LR
  U[Usuários] --> L{Limite por usuário}
  L -->|excedeu| X[429 + Retry-After]
  L -->|ok| A[API]
  A --> P[(PostgreSQL)]
  A --> Q[[Fila]]
  Q --> W[Workers]
  W --> M{{Provedor de IA}}
```

## Na prática

### Desenho 1 · Pico de chamados

**Enunciado:** segunda-feira, 8 h, a rede da empresa cai. Chegam 3.000 chamados em 10 minutos, quando o normal é 5 por minuto. Cada resumo leva 6 segundos, e o provedor aceita 60 chamadas por minuto.

- Abrir chamado continua respondendo em até 500 ms no p95.
- Todo chamado aceito tem resumo em algum momento.
- O atendente precisa saber que o resumo está atrasado.

**Entregue:** quantos workers fazem sentido e quem é o gargalo; em quanto tempo a fila esvazia; o que aparece na tela enquanto isso; e uma alternativa para chamados quase iguais.

### Desenho 2 · Rate limiter

**Enunciado:** um serviço que limita chamadas para várias APIs.

- 10.000 verificações por segundo, com até 5 ms a mais no p99.
- Regras diferentes por plano, trocadas sem deploy.
- Se o armazenamento cair, cada API escolhe se libera ou bloqueia.

**Entregue:** o algoritmo e o que ele permite na virada da janela; onde fica o contador; o que acontece com dois servidores ao mesmo tempo; e a decisão para login e para leitura quando o Redis cai.

Siga o mesmo roteiro do primeiro desenho: requisitos, conta, desenho, falhas e três justificativas. O quadro da aba **Mapa mental** já tem um modelo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f47/f47-desenhos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f47-desenhos
```

## Erros comuns

- Aumentar workers quando o gargalo é o limite do provedor.
- Fila sem dizer em quanto tempo esvazia.
- Contador na memória de cada servidor.

## Teste-se

1. O que uma fila troca?
2. Quando mais workers não ajudam?
3. Por que o login pode bloquear quando o Redis cai, e a leitura liberar?

## Para registrar no seu resumo

- Capacidade, chegada e tempo para esvaziar.
- Onde o excesso é recusado e onde ele espera.
- O que o usuário vê em cada caso.

## Gabarito

1. Erro imediato por espera, sem aumentar a capacidade.
2. Quando o gargalo é outro, como o limite do provedor.
3. Porque no login o risco é ataque de senha; na leitura, o prejuízo maior é ficar fora do ar.
