# Exercício · Modos Manual, AI-Assisted e AI Review na prática

Transforme a aula em duas funções e use-as com as suas tarefas reais.

- `escolherModo({ feitasSozinho, explica, risco, reversivel })` devolve `{ modo, exigencias }`:
  - `feitasSozinho` igual a 0 ou `explica: false`: `"manual"`, sem exigências;
  - senão, `"assistido"`. Exigências, nesta ordem: `"diff pequeno"`, sempre; `"teste escrito por mim"` e `"segunda revisão"` se `risco` for `"alto"`; `"aprovação passo a passo"` se `reversivel: false`.
- `diagnosticar(tarefas)`: cada uma tem `modo`, `minutos`, `retrabalho` (minutos), `explicou` e `alterouTeste`. Olhe só as **assistidas** e devolva a lista de alertas, nesta ordem:
  - `"voltar ao manual"` se menos de 80% foram explicadas;
  - `"assistência não compensa"` se o retrabalho passou de 30% do tempo;
  - `"teste alterado para passar"` se houve algum;
  - `"poucos dados"`, **sozinho**, com menos de 5 tarefas assistidas.

Preencha com 5 tarefas suas desta semana.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-modos-ia
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma semana com duas tarefas permite concluir alguma coisa?
2. Filtre as assistidas primeiro e trate a quantidade antes do resto.
3. Some os minutos de todas antes de dividir; não faça média de porcentagens.

## Leve para o projeto

Os resultados justificam subir ou descer um nível de L1 a L4 na tela Hoje.
