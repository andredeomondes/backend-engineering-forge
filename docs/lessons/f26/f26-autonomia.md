# Mudar uma regra, testar e depurar o fluxo com autonomia

> **Pergunta central:** consigo mudar uma regra do TicketAtlas sozinho, do teste à tela, sem quebrar o que já funcionava?

## Ideia central

Autonomia aqui tem uma prova concreta: receber uma mudança de regra, achar **todos** os lugares que ela toca, escrever o teste que descreve o novo comportamento, implementar e provar que o resto continua verde. A arquitetura em camadas existe para isso: a regra mora num lugar só, o banco a reforça e a interface a reflete.

## Modelo mental

```mermaid
flowchart TD
  P[Pedido: permitir reabrir closed → open] --> T1[Teste de domínio que falha]
  T1 --> D[Domínio: canChangeStatus]
  D --> T2[Teste HTTP: PATCH closed→open = 200]
  T2 --> DB[Banco: CHECK ainda aceita? evento gravado?]
  DB --> UI[Tela: botão Reabrir aparece só em closed]
  UI --> ALL[Suíte inteira verde + commit]
```

## Na prática

Exercício (feche a IA): **permita reabrir um chamado fechado** (`closed → open`), mantendo `open → closed` proibido.

1. **Escreva o comportamento** em uma frase e numa tabela de transições:

   | de \ para | open | in_progress | closed |
   |---|---|---|---|
   | open | — | ✔ | ✘ |
   | in_progress | ✘ | — | ✔ |
   | closed | ✔ (novo) | ✘ | — |

2. **Teste de domínio** com as transições novas e as antigas. Veja falhar.
3. **Implemente** no domínio. Rode `npm test`.
4. **Teste HTTP** do `PATCH` e confira o evento gravado.
5. **Interface:** o botão "Reabrir" aparece só para `closed`. Atualize o teste de componente.
6. **Registre** no README do projeto: pedido, decisão, testes adicionados.

Se algo quebrar, use o roteiro de debugging:

```text
entrada → esperado → obtido → hipótese → experimento → correção → teste de regressão
```

```sh
npm test -- --test-name-pattern="transição"   # só os testes da regra
node --inspect src/server.ts                   # breakpoint no handler do PATCH
git diff                                       # revise cada linha antes do commit
```

> [!DICA]
> Antes de implementar, procure no código onde os status aparecem (`rg "in_progress"` ou a busca do editor). A lista de resultados é o mapa do impacto.

> [!ATENCAO]
> Mudar só a tela e deixar o servidor recusar (ou o contrário) é o bug mais comum de regra duplicada. O teste HTTP pega isso.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f26/f26-autonomia/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-autonomia
```

## Erros comuns

- Implementar sem teste e "testar clicando".
- Esquecer um dos lados (front, back ou banco).
- Quebrar uma transição antiga sem perceber, por falta de teste dela.
- Commit sem explicar a decisão.

## Teste-se

1. Quais arquivos uma mudança de regra toca no TicketAtlas?
2. Por que testar também as transições que *não* mudaram?
3. Que evidência mostra que você fez sozinho?

## Para registrar no seu resumo

- Regra nova = tabela + teste de domínio + teste HTTP + tela.
- Suíte inteira verde antes do commit.
- Registre pedido, decisão e evidência.

## Gabarito

1. Domínio (regra), teste do domínio, serviço e rota (teste HTTP), banco (CHECK e evento), interface (botões e teste de componente) e documentação.
2. Para provar que a mudança não quebrou o que devia continuar igual (regressão).
3. Commit com teste novo escrito antes, a tabela de transições, a decisão registrada no README e a explicação sem consultar a IA.
