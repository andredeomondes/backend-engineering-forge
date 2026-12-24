# Tela de chat com IA: resposta aos poucos, fonte e parada

> **Pergunta central:** o que uma tela de IA precisa ter que uma tela comum não tem?

## Ideia central

A resposta da IA **demora**, chega **aos poucos** e pode estar **errada**. A tela existe para lidar com essas três coisas: mostra o texto enquanto chega, deixa parar, exibe a fonte e permite dizer que não ajudou.

O texto da IA também não é confiável. Mostre como texto ou Markdown com HTML desligado, porque ele pode ter copiado algo malicioso de um documento.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> vazio
  vazio --> esperando: envia
  esperando --> escrevendo: primeiro trecho
  escrevendo --> pronto: fim
  esperando --> parado: parar
  escrevendo --> parado: parar mantém o texto
  esperando --> erro
  escrevendo --> erro: mantém o texto e oferece tentar de novo
  pronto --> esperando: nova pergunta
```

## Na prática

| Parte da tela | Regra |
|---|---|
| enquanto espera | aviso com `role="status"`, e o botão vira **Parar** |
| texto chegando | acrescente ao fim; só acompanhe a rolagem se a pessoa já estava no fim |
| fontes | lista com link e trecho; sem fonte, diga que não encontrou |
| ação sugerida | cartão com o que vai acontecer e os botões **Aprovar** e **Recusar** |
| retorno | "Ajudou" e "Não ajudou", ligados ao id da resposta |
| falha no meio | mantém o que chegou e avisa que ficou incompleto |

**Acessibilidade:** não anuncie cada pedaço no leitor de tela. Anuncie o começo e o fim.

**Parar de verdade:** o `AbortController` corta a conexão, e o servidor precisa repassar isso ao provedor. Senão, você continua pagando por um texto que ninguém lê.

Bibliotecas como o AI SDK entregam parte desse estado pronto. Escreva uma vez à mão para saber o que elas escondem.

## Como fica a tela

![Pergunta aos guias: com fonte, sem evidência e enquanto responde](../../telas/ticketatlas-respostas.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f43-chat-ia/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f43-chat-ia
```

## Erros comuns

- Bloquear a tela até a resposta inteira chegar.
- Apagar o texto parcial quando dá erro.
- Usar `dangerouslySetInnerHTML` com a resposta do modelo.

## Teste-se

1. Quais são as três diferenças de uma resposta de IA para uma tela comum?
2. O que fazer com o texto que já chegou quando a conexão cai?
3. Por que o servidor precisa saber que a pessoa parou?

## Para registrar no seu resumo

- Estados: esperando, escrevendo, pronto, parado e erro.
- Fonte e retorno em toda resposta.
- Texto do modelo nunca vira HTML.

## Gabarito

1. Demora, chega aos poucos e pode estar errada.
2. Manter e avisar que está incompleto.
3. Para cancelar a chamada ao provedor e parar de gastar.
