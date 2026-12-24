# Exercício · Agentes de código: plano, revisão de diff e defeitos plantados (L1 e L2)

Um agente entregou `mudanca.ts`, uma busca de chamados. A spec era:

1. solicitante vê só os próprios chamados; atendente vê todos;
2. `status` é opcional e filtra;
3. `limit` vai de 1 a 100, com padrão 20; fora disso é recusado com erro;
4. a resposta traz só `id`, `title` e `status`;
5. a ordem é do mais novo para o mais antigo, e a lista recebida não muda.

Há **4 defeitos**. Leia por 20 minutos, sem IA. Para cada um que achar, acrescente uma verificação em `verificacoes`: uma função que recebe `buscar` e lança erro quando a regra é quebrada.

A correção roda suas verificações sobre uma versão certa, que precisa passar em todas, e sobre versões com um defeito cada. Ela só diz quantos você pegou.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f45-revisao-diff
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Qual regra da spec você ainda não testou?
2. Monte uma lista com dois solicitantes, campos a mais e datas fora de ordem.
3. Teste também os limites: 0, 1, 100, 101 e um valor que não é número inteiro.

## Leve para o projeto

Com 3 de 4, você cumpriu uma das três partes do nível L2.
