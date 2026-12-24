# Alucinação: por que acontece e como permitir "não sei"

> **Pergunta central:** como evito que o sistema afirme, com toda a confiança, algo que não existe?

## Ideia central

Um LLM gera o texto **mais provável**, não o mais verdadeiro. Quando a informação não está no contexto nem ficou bem aprendida, a continuação provável ainda parece uma resposta. O tom é o mesmo nos dois casos, e por isso o erro engana.

Não dá para zerar com um prompt. Dá para **reduzir** e, principalmente, para **perceber**: dar a fonte, exigir a citação, permitir a abstenção e conferir no código o que for conferível.

## Modelo mental

```mermaid
flowchart TB
  P[Pergunta] --> F{Há fonte no contexto?}
  F -->|não| N[Diz que não encontrou]
  F -->|sim| R[Responde e cita o trecho]
  R --> V{"O código acha a citação na fonte?"}
  V -->|sim| U[Mostra com a fonte]
  V -->|não| N
```

## Na prática

Quatro camadas, da mais barata à mais cara:

1. **Contexto:** entregue o trecho certo. Boa parte das alucinações é falta de informação.
2. **Saída com escape:** o schema permite `abstained: true`. Se só existe o campo `answer`, o modelo sempre preenche.
3. **Conferência por código:** o id citado existe? O trecho citado está mesmo no documento? O número da resposta aparece na fonte?
4. **Avaliação:** perguntas **sem resposta** no conjunto de testes, para medir se ele se cala.

A abstenção tem custo: um sistema que diz "não sei" para tudo não erra e também não serve. Meça os dois lados: respostas erradas e abstenções indevidas.

> [!ATENCAO]
> Perguntar "você tem certeza?" não verifica nada. O modelo gera outra continuação provável, às vezes trocando uma resposta certa por uma errada.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-alucinacao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-alucinacao
```

## Erros comuns

- Confiar no tom seguro ou numa nota de confiança que o próprio modelo inventou.
- Aceitar a citação sem conferir se ela existe.
- Testar só perguntas que têm resposta.

## Teste-se

1. Por que o modelo inventa em vez de se calar?
2. Que conferência dá para fazer sem outro modelo?
3. Por que incluir perguntas sem resposta nos testes?

## Para registrar no seu resumo

- Provável não é verdadeiro.
- Fonte, abstenção permitida, conferência por código e medição.
- Medir erro e abstenção indevida juntos.

## Gabarito

1. Porque ele gera a continuação mais provável, e um texto que parece resposta é provável.
2. Ver se a citação e os números aparecem na fonte.
3. Para medir se o sistema se abstém quando deve.
