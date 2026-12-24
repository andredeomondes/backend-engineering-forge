# Exercício · Agentes de código: worktrees, skills e subagentes (L3)

Você é o revisor. Um agente entregou `mudanca.ts`, o worker que gera resumos em lote. A spec era:

1. processa `jobs` com no máximo `limite` ao mesmo tempo;
2. antes de chamar o modelo, consulta `jaFeito(id)`; se já houver resumo, pula;
3. um job que falha **não** para os outros; entra em `falhas` com o id;
4. só entra em `feitos` depois que `salvar` terminar com sucesso;
5. devolve `{ feitos, falhas, pulados }`.

Há **4 defeitos**. Você tem 20 minutos, sem IA. Escreva `verificacoes`: funções assíncronas que recebem `processar` e lançam erro quando uma regra é quebrada. Elas rodam sobre a versão certa, que precisa passar, e sobre versões com um defeito cada.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f50-agentes-paralelos
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que registro mostraria quantos jobs rodaram ao mesmo tempo?
2. Monte dependências falsas que anotam o que aconteceu e em que ordem.
3. Dê a `salvar` uma pequena espera e uma falha: dois defeitos só aparecem assim.

## Leve para o projeto

Com 3 de 4, repita com um diff real da sua Plateia.
