# Avaliação desde o primeiro projeto de IA

> **Pergunta central:** como sei que a mudança de hoje não estragou o que funcionava ontem?

## Ideia central

Código comum tem uma resposta certa, e o teste compara. Um sistema com LLM pode dar respostas diferentes para a mesma entrada, várias delas boas. A **avaliação**, ou eval, é o teste desse mundo: um conjunto de casos, uma forma de dar nota e uma regra que diz se passou.

Comece pequeno e cedo. Vinte casos reais escritos à mão valem mais que mil gerados que ninguém leu.

## Modelo mental

```mermaid
flowchart LR
  C[casos com resposta esperada] --> S[sistema]
  S --> N[notas por caso]
  N --> P{passa no limite?}
  P -->|sim| A[a mudança pode entrar]
  P -->|não| L[ler as falhas]
  L --> C
```

## Na prática

Use a forma mais **barata** de dar nota que resolva:

| Tipo | Exemplo | Quando |
|---|---|---|
| código | é JSON válido? cita o guia certo? | sempre que der |
| comparação | rótulo igual ao esperado | classificação, extração |
| juiz com modelo | a resposta é fiel ao trecho? | texto livre |
| pessoa | é útil? | para calibrar o juiz |

**Um bom conjunto tem:** casos comuns, difíceis, sem resposta, maliciosos e cada defeito que já apareceu. Achou um erro em uso? Vira caso.

**Vários critérios, vários limites.** Vazamento tem limite **zero**: um caso reprova tudo. Utilidade pode exigir 85%. Não faça média entre os dois.

> [!DICA]
> Guarde cada execução com data, versão do prompt e do modelo. Sem histórico, não dá para dizer que melhorou.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f41-evals-primeiros-projetos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-evals-primeiros-projetos
```

## Erros comuns

- Esperar o sistema ficar pronto para então avaliar.
- Uma nota média única, que esconde uma falha grave.
- Casos que só repetem o que já funciona.

## Teste-se

1. Por que começar com verificação por código?
2. Por que vazamento tem limite zero?
3. De onde vêm os melhores casos novos?

## Para registrar no seu resumo

- Casos, nota e limite.
- Código antes de juiz.
- Cada defeito encontrado vira caso.

## Gabarito

1. Porque é barata, rápida e dá sempre o mesmo resultado.
2. Porque um único caso já é um dano que nenhuma média compensa.
3. Das falhas que apareceram em uso.
