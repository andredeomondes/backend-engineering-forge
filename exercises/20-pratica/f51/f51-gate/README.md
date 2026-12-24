# Exercício · Gate do Bloco 4: defesa da arquitetura e incidente simulado

Marque **45 minutos**, sem IA. A pasta tem `incidente.json`, com os registros de uma manhã ruim: `logs` da API, do worker e do Python, `metricas` por minuto e `deploys`.

Primeiro, investigue: abra o arquivo, filtre no terminal e escreva a linha do tempo no seu resumo. Depois preencha as respostas e escreva a ferramenta que você gostaria de ter tido.

- `resposta`: `{ inicio, deploy, servico, causa, naoFoi }`.
  - `inicio`: o minuto (`HH:MM`) em que a taxa de erro passou de 5%;
  - `deploy`: o id do deploy que causou;
  - `servico`: onde a falha **nasceu**;
  - `causa`: `"indice"`, `"segredo"`, `"prazo"`, `"schema"` ou `"memoria"`;
  - `naoFoi`: o id de outro deploy, próximo, que parece culpado e não é.
- `linhaDoTempo(logs, requestId)`: os registros daquela requisição, por `t`, como `"HH:MM:SS.mmm servico mensagem"`.
- `primeiroErro(logs)`: para cada `requestId` com algum `level: "error"`, o serviço do erro **mais antigo**. Devolve `{ servico: quantidade }`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f51-gate
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. O serviço que mais registra erros é o que tem o defeito?
2. Comece por uma requisição que falhou e siga o `requestId` por todos os serviços.
3. O sintoma aparece em quem espera; a causa costuma estar em quem demorou a responder ou respondeu errado.

## Leve para o projeto

Escreva o postmortem de uma página com o que achou. Depois provoque uma falha na sua Plateia e repita.
