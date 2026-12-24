# Conjuntos de avaliação e modelo como juiz

> **Pergunta central:** posso deixar um modelo dar nota para outro, e como sei que a nota presta?

## Ideia central

Ler 200 respostas a cada mudança não cabe em 5 horas por semana. Um **juiz** é um modelo que lê pergunta, trecho e resposta e diz se um critério foi cumprido. Ele escala, mas também erra: prefere respostas longas, favorece a primeira opção e concorda demais.

Por isso o juiz é tratado como um instrumento que precisa de **calibração**. Você dá nota a uma amostra, compara com as dele e só confia se concordarem bem mais do que o acaso.

## Modelo mental

```mermaid
flowchart LR
  A[40 respostas] --> H[suas notas, sem ver as do juiz]
  A --> J[notas do juiz]
  H --> K{"concordância além do acaso"}
  J --> K
  K -->|baixa| R[melhorar a rubrica]
  R --> J
  K -->|boa| U[juiz avalia o resto]
  U -->|a cada mudança do juiz| A
```

## Na prática

**O conjunto:** separe **desenvolvimento**, que você olha à vontade, e **teste**, que só roda antes de decidir. Se ajustar olhando o teste, ele vira desenvolvimento.

**O juiz:**

1. Peça **uma** coisa por vez, com resposta de sim ou não. Nota de 1 a 10 varia sem motivo.
2. Peça o trecho que justifica **antes** do veredito.
3. Em comparação A contra B, rode nas **duas ordens**. Se o vencedor troca com a posição, é empate.
4. Fixe a versão do modelo juiz. Trocou? Calibre de novo.

**Concordância simples engana.** Se 90% das respostas são boas, um juiz que diz "boa" para tudo concorda em 90%. O **kappa de Cohen** desconta o acaso: `0` é sorte e `1` é concordância total. Acima de cerca de `0,6` costuma servir; decida pelo risco.

> [!ATENCAO]
> Olhe os erros mais graves do juiz: quantas respostas **ruins** ele aprovou? É esse número que protege o usuário.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f41-datasets-juiz/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-datasets-juiz
```

## Erros comuns

- Confiar no juiz sem comparar com notas humanas.
- Relatar só a porcentagem de concordância.
- Mostrar ao juiz qual resposta é a versão nova.

## Teste-se

1. Por que a concordância simples engana?
2. Como reduzir o viés de posição?
3. Quando recalibrar o juiz?

## Para registrar no seu resumo

- Desenvolvimento e teste separados.
- Um critério, sim ou não, com justificativa.
- Kappa e quantas ruins o juiz aprovou.

## Gabarito

1. Porque com classes desbalanceadas dá para concordar muito só por acaso.
2. Rodar a comparação nas duas ordens e tratar divergência como empate.
3. Quando mudar o modelo, o prompt ou a rubrica do juiz.
