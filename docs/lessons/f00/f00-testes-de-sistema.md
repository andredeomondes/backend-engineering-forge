# Testes de sistema separados dos exercícios

> **Pergunta central:** se um teste falha, como sei se quebrei o app ou se só não terminei um exercício?

## Ideia central

Neste repositório, um teste vermelho pode significar duas coisas. Num **exercício**, é normal: ele começa falhando e fica verde quando você termina. No **sistema**, é um defeito que precisa ser corrigido agora.

Misturar os dois ensina a ignorar vermelho, e aí ninguém percebe a falha de verdade. Por isso há comandos separados, e só a suíte do sistema bloqueia o envio.

## Modelo mental

```mermaid
flowchart TB
  A[Arquivos de teste] --> S{De que tipo?}
  S -->|ferramentas do Forge| G["npm run test:system · sempre verde"]
  S -->|exercício em andamento| E["npm test · começa vermelho"]
  G --> C[Bloqueia commit e CI]
  E --> P[Mostra seu progresso]
```

## Na prática

A mesma ideia aparece em qualquer empresa, com outros nomes:

| Grupo | Quando roda | Se falhar |
|---|---|---|
| rápidos, sem rede | a cada commit | bloqueia |
| integração, com banco | em cada PR | bloqueia |
| ponta a ponta, lentos | antes do deploy | investiga e decide |
| instáveis | separados, com prazo | corrige ou apaga |

Um teste que falha às vezes, sem mudança no código, é **instável**. Ele destrói a confiança na suíte inteira. Causas comuns: hora atual, ordem de execução, rede e espera por tempo fixo.

> [!DICA]
> Conferiu que `0 testes` rodaram? Um padrão de nome errado faz a suíte passar sem testar nada.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-testes-de-sistema/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-testes-de-sistema
```

## Erros comuns

- Aceitar "esse aí sempre falha".
- Repetir o teste até passar.
- Suíte que passa porque não achou nenhum arquivo.

## Teste-se

1. O que significa vermelho num exercício e no sistema?
2. Por que um teste instável é grave?
3. Que risco existe em `0 testes`?

## Para registrar no seu resumo

- Dois grupos, dois comandos.
- Só o que deve estar verde bloqueia.
- Zero testes não é sucesso.

## Gabarito

1. No exercício, trabalho a fazer. No sistema, defeito a corrigir já.
2. Porque ensina a ignorar falhas, inclusive as verdadeiras.
3. A suíte parece verde sem ter verificado nada.
