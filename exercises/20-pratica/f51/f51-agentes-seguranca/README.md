# Exercício · Agentes de código: MCP, permissões, custo e dois agentes (L4)

Um agente entregou `mudanca.ts`: a aprovação de estorno. A spec era:

1. só `manager` aprova, e **nunca** a própria proposta;
2. a proposta precisa estar `pending` e dentro do prazo (`agora < expiresAt`);
3. o `argsHash` que a pessoa viu precisa ser igual ao da proposta;
4. aprovar de novo a proposta já executada devolve o mesmo estorno, sem executar outra vez;
5. a execução usa os `args` **guardados na proposta**, e não os que vieram no pedido.

Recusa lança `Error`. Há **4 defeitos**, em 20 minutos, sem IA. Escreva `verificacoes`, funções assíncronas que recebem `aprovar` e lançam erro quando uma regra é quebrada. Aqui o alvo é achar **os quatro**: é dinheiro.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f51-agentes-seguranca
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Qual das cinco regras você ainda não atacou?
2. Crie uma função que monta uma proposta válida e aceita mudanças, e um `executar` falso que anota os valores.
3. Teste o instante exato do prazo, e mande no pedido um valor diferente do que está na proposta.

## Leve para o projeto

Faça a mesma revisão na aprovação da sua Plateia, com um segundo agente ao lado.
