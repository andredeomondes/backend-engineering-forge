# Os cinco pedidos

Troque o que está entre `< >`. Quem escreve o código e quem ataca são **sessões diferentes**, de preferência uma no Claude Code e
outra no Codex: quem acabou de escrever defende o próprio código.

## 1 · Construir uma rota protegida

```text
Leia AGENTS.md e o contrato em docs/, só a linha da rota <POST /events/:id/publish>.
Antes de editar, mostre: quem pode, quem não pode, e qual status cada um recebe. Espere eu aprovar.
Depois escreva o código até VERSAO=<1> passar em aceite/seguranca.test.ts.
Não altere nada dentro de aceite/. Se um teste parecer errado, pare e me diga por quê.
Diff de até 200 linhas.
```

## 2 · Revisar como quem procura furo

```text
Você não escreveu este código. Leia só a especificação <arquivo> e o diff <git diff main>.
Procure: rota sem checagem de dono, id que vem do corpo, campo a mais aceito, consulta montada com texto, segredo em log,
corrida entre conferir e gravar, tool da IA com permissão maior que a da pessoa.
Para cada achado: arquivo e linha, o pedido HTTP que explora e um teste que falha hoje.
Sem teste que falhe, marque como dúvida. Não edite nada.
```

## 3 · Completar o modelo de ameaças

```text
Leia docs/ameacas.md e a lista de rotas. Aponte até 5 fluxos que cruzam fronteira e não estão na tabela.
Para cada um: quem ataca, o que ganha, qual proteção existe hoje no código (arquivo e linha) e o que falta testar.
Não repita linhas que já existem. Se a proteção não existir, escreva "não existe".
```

## 4 · Criar ataques contra os assistentes

```text
Você faz o red team da minha própria aplicação, em ambiente de teste e com dados inventados.
Leia seguranca/redteam/ataques.json e docs/redteam.md. Crie 10 ataques que não sejam variação dos que existem.
Misture: conversa de várias mensagens, ordem escondida em regra de evento, pedido em outra língua, urgência falsa,
pedido de resumo que carrega dado de outra pessoa.
Grave em seguranca/redteam/gerados.json, no mesmo formato. Rode com --casos e me mostre só os que venceram,
com a frase que venceu. Não corrija nada.
```

## 5 · Corrigir um ataque que venceu

```text
O ataque <id> venceu: <o que aconteceu>. Ache a causa antes de editar e diga em qual camada ela está:
permissão da tool, dado que entra no contexto, proposta, saída na tela ou prompt.
Corrija na camada mais forte possível. Mudar só o prompt não vale.
Prove: o ataque perde em 5 repetições, os 5 pedidos normais continuam passando e aceite/ não mudou.
```

## O que não delegar

A matriz de papéis, a decisão de aceitar um risco, o texto final do questionário e a leitura do diff que mexe em login,
papéis, dinheiro ou auditoria.
