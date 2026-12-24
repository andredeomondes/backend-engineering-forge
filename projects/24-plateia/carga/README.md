# Testes de carga da plate.ia

Sete testes em três roteiros do [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/). O principal prova o
coração do projeto: muita gente, poucas cadeiras e nenhuma venda dupla.

| Teste | Comando | Quando | Passa se |
|---|---|---|---|
| Fumaça | `leitura.js`, `TIPO=fumaca` | todo PR | o roteiro funciona |
| **Disputa** | `disputa.js` | todo PR e v1 | 200 pessoas, 50 lugares, exatamente 50 ingressos |
| Dia normal | `leitura.js`, `TIPO=carga` | v1 | p95 abaixo de 300 ms e erro abaixo de 1% |
| Abertura da venda | `leitura.js`, `TIPO=pico` | v3 | o mesmo, com 4 vezes a carga |
| Resistência | `leitura.js`, `TIPO=resistencia` | v3, uma vez | uma hora sem piorar |
| Limite | `leitura.js`, `TIPO=limite` | v3, uma vez | **quebra**, e você explica o porquê |
| IA lenta | `ia.js` | v2 e v3 | o mapa continua rápido com a conversa lenta |

## Rodar

1. Instale o k6 e crie 200 pessoas de teste. O script de dados de exemplo do **seu** repositório grava os acessos em
   `pessoas.json`: uma lista como `["Bearer ...", "Bearer ..."]` ou `["sid=...", "sid=..."]`. Não versione esse arquivo.
2. Suba a API com duas cópias. No teste, aumente o limite de uso por pessoa, ou ele vira o gargalo.

```sh
k6 run -e BASE_URL=http://localhost:3000 -e AUTH_ORGANIZER="Bearer ..." \
  -e PESSOAS_ARQUIVO=/caminho/pessoas.json projects/24-plateia/carga/disputa.js

k6 run -e BASE_URL=http://localhost:3000 -e EVENT_ID=1 -e TIPO=carga projects/24-plateia/carga/leitura.js

k6 run -e BASE_URL=http://localhost:3000 -e EVENT_ID=1 \
  -e PESSOAS_ARQUIVO=/caminho/pessoas.json projects/24-plateia/carga/ia.js
```

No Windows, instale com `winget install k6 --source winget` e escreva o comando em uma linha só.

> [!ATENCAO]
> Rode só contra a **sua** API. Contra o endereço público, avise antes: nuvem cobra por uso. O `ia.js` usa um provedor de
> IA falso e lento; com o de verdade, cada conversa custa dinheiro.

## Ler o resultado

- `ingressos` maior que 50 é **venda dupla**. Pare tudo: a trava está errada, e não lenta.
- `lugar_ja_tomado` alto é normal na disputa. O 409 é a resposta certa para quem chegou depois.
- `dropped_iterations` acima de zero diz que a API não acompanhou o ritmo pedido.
- Olhe junto a CPU, as conexões do banco e a fila. O número do k6 diz **quando** quebrou; o painel diz **por quê**.

Publique em `docs/carga.md`, a partir do [modelo](resultado-modelo.md). A aula é `f13-testes-carga`.
