# Custo e latência: cache, lote, roteamento e p95

> **Pergunta central:** como corto a conta pela metade sem perceber queda de qualidade?

## Ideia central

Otimizar sem medir é chutar. Primeiro descubra **onde** está o gasto: quase sempre poucas rotas, ou um pedaço enorme do prompt, respondem pela maior parte. Depois mude **uma** coisa, rode as mesmas avaliações e só fique com ela se a qualidade não cair além do limite combinado **antes**.

As alavancas têm ordem: pare de fazer o que é inútil, reaproveite, troque por algo menor e só então negocie preço.

## Modelo mental

```mermaid
flowchart TB
  M["medir: custo por rota e por parte do prompt"] --> A["1 · eliminar: chamada repetida, contexto inútil"]
  A --> B["2 · reaproveitar: cache de prefixo, cache de resposta"]
  B --> C["3 · trocar: modelo menor nos casos fáceis"]
  C --> D["4 · adiar: lote para o que não tem pressa"]
  D --> E[mesmos evals, antes e depois]
```

## Na prática

| Alavanca | Ganha | Cuidado |
|---|---|---|
| cache de prefixo | custo e primeira palavra | a parte fixa precisa ser idêntica, até no espaço |
| cache de resposta | tudo | a **permissão** entra na chave |
| modelo menor | custo e tempo | meça por tipo de caso |
| lote | preço menor em vários provedores | a resposta pode levar horas |
| resposta mais curta | tempo total | peça o formato, e não "seja breve" |
| paralelo | latência | não muda o custo |

**Roteamento:** o barato tenta; se o schema falhar, a confiança verificável for baixa ou o caso for de um tipo difícil, passa para o caro. Conte o custo das **duas** chamadas: se metade sobe, talvez o roteador não compense.

**Para praticar cada alavanca:** lote em `f49-lote`, cache de prefixo em `f55-cache-prompt` e modelo reserva em `f51-gateway-modelos`.

**p95, e não média.** E olhe por etapa: cortar 200 ms de uma busca não muda nada quando o modelo leva 5 s.

> [!ATENCAO]
> Cache de resposta sem o papel do usuário na chave entrega o conteúdo de um guia restrito a quem não pode ver. É o vazamento mais fácil de criar nesta etapa.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f51-custo-latencia/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f51-custo-latencia
```

## Erros comuns

- Trocar o modelo e olhar só a conta.
- Cache de resposta que ignora permissão e versão do guia.
- Otimizar a etapa que já era rápida.

## Teste-se

1. Qual a ordem das alavancas?
2. O que precisa entrar na chave do cache de resposta?
3. Por que contar as duas chamadas no roteamento?

## Para registrar no seu resumo

- Medir por rota antes de mexer.
- Permissão na chave do cache.
- Uma mudança, mesmos evals, p95 por etapa.

## Gabarito

1. Eliminar, reaproveitar, trocar por menor e adiar.
2. Além da pergunta, o papel do usuário e a versão dos guias, do prompt e do modelo.
3. Porque o caso difícil paga o modelo barato e o caro.
