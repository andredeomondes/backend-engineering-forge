# Projeto: comparador de modelos com métricas

> **Pergunta central:** como escolho entre três modelos sem me guiar pelo ranking do momento?

## Ideia central

Um ranking público mede outras tarefas, com outros dados. A pergunta certa é: na **minha** tarefa, com o **meu** limite de custo e de tempo, qual modelo passa e custa menos?

A escolha tem duas etapas. Primeiro, **elimine** quem não cumpre o mínimo: qualidade, latência e formato válido. Depois, entre os que passaram, escolha o mais barato. Fazer média de tudo numa nota só esconde um modelo que é ótimo no preço e falha no que importa.

## Modelo mental

```mermaid
flowchart TB
  C[mesmos casos, mesmo prompt] --> M1[modelo A]
  C --> M2[modelo B]
  C --> M3[modelo C]
  M1 --> R[qualidade · p95 · custo · formato inválido]
  M2 --> R
  M3 --> R
  R --> E{cumpre os mínimos?}
  E -->|não| X[fora, com o motivo]
  E -->|sim| B[o mais barato]
```

## Na prática

1. Fixe os mínimos **antes** de rodar. Depois, qualquer número parece aceitável.
2. Rode cada caso mais de uma vez: a mesma entrada pode dar respostas diferentes.
3. Anote a **data** e a versão exata do modelo. Um apelido como "latest" muda sem avisar.
4. Olhe as falhas uma a uma. Dois modelos com 90% podem errar em lugares bem diferentes.
5. Considere rotear: o barato resolve os casos fáceis, e o caro fica com os difíceis.

**Relatório honesto:** número de casos, repetições, data, o que não foi medido e o conjunto usado.

> [!ATENCAO]
> Antes de mandar dados a um provedor, confira o que ele faz com eles. Nesta trilha, os dados são sempre fictícios.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f40/f40-comparador-modelos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f40-comparador-modelos
```

## Erros comuns

- Escolher pela média de uma nota inventada.
- Comparar modelos com prompts ajustados só para um deles.
- Ignorar a taxa de resposta fora do formato.

## Teste-se

1. Por que eliminar antes de comparar preço?
2. Por que fixar os mínimos antes de rodar?
3. O que anotar para a comparação valer depois?

## Para registrar no seu resumo

- Mínimos primeiro, preço depois.
- Mesmos casos, mesmo prompt, versão anotada.
- Ler as falhas, não só a média.

## Gabarito

1. Porque um modelo barato que não cumpre o mínimo não serve.
2. Para não ajustar a exigência ao resultado que apareceu.
3. Versão do modelo, data, prompt e conjunto de casos.
