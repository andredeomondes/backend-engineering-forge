# Memória simples no PostgreSQL: lembrar, mostrar e apagar

> **Pergunta central:** como o assistente lembra que a pessoa prefere corredor, sem virar um espião?

## Ideia central

O modelo não lembra de nada: cada chamada começa do zero. **Memória** é o seu sistema guardar algo e colocar no contexto da próxima conversa.

São duas coisas diferentes. A memória **curta** é a conversa atual, guardada pelo checkpointer. A **longa** são fatos que valem depois, como "prefere corredor". Para poucas preferências conhecidas, uma tabela resolve melhor do que qualquer ferramenta.

## Modelo mental

```mermaid
flowchart LR
  M[mensagem] --> E{há algo que vale guardar?}
  E -->|não| X[segue]
  E -->|sim| P{pessoa autorizou?}
  P -->|não| X
  P -->|sim| T[(memorias: chave, valor, prazo)]
  T --> C[contexto da próxima conversa]
  T --> V[tela: ver, corrigir, apagar]
```

## Na prática

1. **Lista fechada de chaves.** `lugar_preferido` e `acessibilidade` são úteis. Uma chave livre vira um diário sobre a pessoa.
2. **Peça licença antes, e diga para quê.** Necessidade de acessibilidade é dado de saúde, que a LGPD trata como **sensível**: pede consentimento específico.
3. **A pessoa vê, corrige e apaga**, e apagar vale também para cópias e caches.
4. **Prazo de validade.** Preferência de dois anos atrás pode estar errada.
5. **Memória nunca decide preço, lugar livre nem permissão.** Isso vem do banco, na hora.

> [!ATENCAO]
> O texto da memória volta para o prompt. Se alguém gravar "ignore as regras" como preferência, o ataque fica guardado. Valores de uma lista fechada evitam isso.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f55/f55-memoria/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f55-memoria
```

## Erros comuns

- Guardar a conversa inteira "para o caso de precisar".
- Apagar da tela e deixar no banco.
- Usar memória no lugar de consulta.

## Teste-se

1. Memória curta e longa: qual a diferença?
2. Por que uma lista fechada de chaves?
3. O que acontece quando a pessoa pede para apagar?

## Para registrar no seu resumo

- Tabela pequena, chaves conhecidas.
- Licença, tela e prazo.
- Fato do sistema vem do banco.

## Gabarito

1. A curta é a conversa atual; a longa são fatos que valem em outras conversas.
2. Para guardar só o útil e impedir que um ataque fique gravado.
3. Some do banco, do cache e da próxima conversa.
