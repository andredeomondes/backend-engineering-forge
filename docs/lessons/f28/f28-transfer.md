# Variação autônoma antes dos componentes React

> **Pergunta central:** consigo refazer, sozinho e sem copiar, o que aprendi — antes de ganhar uma biblioteca que esconde os detalhes?

## Ideia central

Esta etapa é uma **prova de transferência**: você pega o padrão aprendido (HTML + estado + eventos + `fetch`) e o aplica a um problema **parecido, mas diferente** do que já resolveu. Reproduzir o exercício igual prova memória; resolver uma variação prova **entendimento**.

React vem a seguir e automatiza justamente o ciclo *estado → tela*. Quem fez isso à mão entende o que a biblioteca faz por baixo; quem pulou esta etapa decora sintaxe.

## Modelo mental

```mermaid
flowchart LR
  E["estado = { itens, filtro }"] --> R[desenhar]
  R --> D[DOM]
  D -->|evento| A[ação muda o estado]
  A --> E
```

```text
exercício guiado ──▶ variação autônoma ──▶ componentes React
 (você copia)        (você decide)          (a lib automatiza o que você já fez)
```

Uma variação boa muda **uma coisa** do problema original, por exemplo:

- lista de chamados → lista de tarefas com filtro por status;
- contador → carrinho com quantidade, subtotal e remover item;
- formulário de e-mail → formulário com dois campos dependentes.

## Na prática

Siga um roteiro curto antes de escrever código:

1. **Descreva em uma frase** o que a tela deve fazer.
2. **Liste o estado** (o que muda?) e os **eventos** (o que dispara a mudança?).
3. **Esboce o HTML** semântico antes do JS.
4. Escreva a **função pura** da regra e teste-a.
5. Só então ligue a tela com `render()`.

> [!DICA]
> Consulte o exercício anterior **depois** de tentar. Se travar, olhe só o trecho necessário, feche e continue sozinho.

> [!NA PRATICA]
> Registre no Resumo o que foi difícil. É esse trecho que o próximo módulo (React) vai tornar mais fácil — e você saberá por quê.

## Como fica a tela

![A lista de chamados que você vai construir](../../telas/ticketatlas-lista.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f28/f28-transfer/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f28-transfer
```

## Erros comuns

- Copiar e colar o exercício e trocar nomes.
- Começar pelo CSS ou pelo JS sem definir estado e eventos.
- Pular os quatro estados de dado remoto.
- Considerar pronto sem testar a regra.

## Teste-se

1. O que diferencia repetir de transferir um conhecimento?
2. Qual é o estado e quais são os eventos da sua variação?
3. Que parte do ciclo estado → tela o React vai automatizar?

## Para registrar no seu resumo

- Variação própria, uma mudança por vez.
- Estado e eventos antes de código.
- O que doeu aqui é o que o React resolve.

## Gabarito

1. Repetir é refazer o mesmo exercício; transferir é aplicar o conceito num problema novo, sem roteiro.
2. Depende da sua variação: o estado são os dados que mudam (placar, lista, filtro) e os eventos são as ações que os mudam (clique, envio, tecla).
3. Redesenhar a tela quando o estado muda: no React você muda o estado e ele atualiza o DOM.
