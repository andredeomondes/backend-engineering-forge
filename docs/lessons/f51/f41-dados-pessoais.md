# Dados pessoais na IA: mascarar, devolver e apagar

> **Pergunta central:** como uso um provedor externo sem mandar nome, CPF e e-mail de quem me escreveu?

## Ideia central

Mandar um chamado para um provedor é **compartilhar dado pessoal com outra empresa**. A LGPD pede finalidade, o mínimo necessário e respeito aos direitos da pessoa, como pedir a exclusão. A solução técnica começa antes do modelo: ele raramente precisa saber **quem** é a pessoa.

A ideia é trocar cada dado por uma etiqueta estável, como `[EMAIL_1]`, chamar o modelo e colocar o valor de volta só na resposta mostrada a quem pode ver. O modelo ainda entende que `[EMAIL_1]` aparece duas vezes.

## Modelo mental

```mermaid
sequenceDiagram
  participant U as Usuário
  participant A as Sua API
  participant P as Provedor
  U->>A: "sou ana@x.dev"
  A->>A: troca por [EMAIL_1] e guarda o mapa só na memória
  A->>P: "sou [EMAIL_1]"
  P-->>A: "Olá, [EMAIL_1]"
  A->>A: coloca o valor de volta
  A-->>U: "Olá, ana@x.dev"
  A->>A: log recebe só o texto mascarado
```

## Na prática

| Onde o dado escapa | O que fazer |
|---|---|
| no prompt | mascarar antes de sair |
| no log e no trace | gravar a versão mascarada |
| no índice do RAG | mascarar antes do embedding ou separar por dono |
| no conjunto de avaliação | dado fictício |
| no provedor | contrato, região e prazo de retenção escritos em um ADR |

1. O mapa vive na requisição. Guardá-lo no log desfaz tudo.
2. Expressão regular pega e-mail, CPF e telefone. **Nome** e endereço pedem um reconhecedor de entidades, como o Presidio, e ele também erra.
3. **Apagar é um caminho no código.** Liste tudo que veio da pessoa: linha, embedding, cache, trace e arquivo.
4. Se o texto do usuário já tiver `[EMAIL_1]` escrito, a volta pode trocar a coisa errada. Trate esse caso.

> [!ATENCAO]
> Mascarar reduz risco, mas "o síndico do prédio azul da rua X" ainda identifica alguém. Não chame isso de anônimo. Aqui você aprende o mecanismo; a decisão jurídica é de quem cuida disso na empresa.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f41-dados-pessoais/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-dados-pessoais
```

## Erros comuns

- Mascarar o prompt e gravar o original no trace.
- Usar a mesma etiqueta para duas pessoas.
- Apagar a linha e esquecer o embedding.

## Teste-se

1. Por que usar etiquetas numeradas em vez de `[REMOVIDO]`?
2. Onde o mapa pode ficar?
3. O que apagar além da linha da pessoa?

## Para registrar no seu resumo

- Menos dado para fora.
- Etiqueta estável, mapa em memória.
- Apagar tudo que derivou da pessoa.

## Gabarito

1. Para o modelo distinguir as pessoas e para poder devolver o valor certo.
2. Na memória da requisição, nunca no log ou no provedor.
3. Embeddings, cache, traces e arquivos derivados.
