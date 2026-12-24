# Reserva de lugar: duas pessoas, uma cadeira

> **Pergunta central:** duas pessoas clicam na mesma cadeira no mesmo segundo. Como garanto que só uma fica com ela?

## Ideia central

É a parte difícil de qualquer sistema de ingressos. O erro clássico é **ler e depois gravar**: as duas requisições leem "livre", as duas gravam, e a cadeira é vendida duas vezes.

A saída é deixar o **banco** decidir. Uma única instrução confere e muda ao mesmo tempo, ou a linha é travada antes da conferência. Quem chega depois encontra o lugar ocupado.

## Modelo mental

```animacao
disputa-lugar
```

## Na prática

A reserva tem um prazo. Enquanto a pessoa preenche os dados, o lugar fica **segurado**; se o prazo passa, ele volta.

```mermaid
stateDiagram-v2
  [*] --> livre
  livre --> segurado: reservar
  segurado --> livre: prazo passou ou desistiu
  segurado --> vendido: confirmar
  vendido --> livre: reembolso
```

| Forma | Como funciona | Cuidado |
|---|---|---|
| `UPDATE ... WHERE livre` | muda só se ainda valer; conte as linhas mudadas | com vários lugares, todos ou nenhum |
| `SELECT ... FOR UPDATE` | trava as linhas, confere e muda | trave sempre na mesma ordem, para não haver impasse |
| índice único | o banco recusa a segunda linha | a expiração precisa de outra regra |

1. **Tudo ou nada**: quem pediu 3 cadeiras juntas não quer 2.
2. **Trave em ordem** (`ORDER BY id`). Uma pessoa pega A1 e depois A2; a outra, A2 e depois A1: sem ordem, uma espera a outra para sempre.
3. **O prazo vale na consulta.** Um lugar vencido já está livre, mesmo que a limpeza não tenha rodado.
4. **Use o relógio do banco** em produção. O relógio de cada servidor pode divergir.

**Desenhe também:** a aba **Mapa mental** desta aula tem um quadro com espaço para o banco e para a reserva da plate.ia. Faça antes de ver qualquer solução.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f53/f53-reserva-lugar/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f53-reserva-lugar
```

## Erros comuns

- Conferir no código e gravar depois, sem trava.
- Confiar no botão desligado da tela.
- Depender da limpeza periódica para liberar o lugar.

## Teste-se

1. Por que ler e depois gravar falha?
2. Para que travar em ordem?
3. O job de limpeza atrasou. O lugar vencido pode ser reservado?

## Para registrar no seu resumo

- O banco decide, numa transação.
- Todos os lugares ou nenhum.
- Vencido é livre.

## Gabarito

1. Porque outra requisição pode gravar entre a leitura e a gravação.
2. Para duas transações não ficarem uma esperando a outra.
3. Pode, porque a consulta confere o prazo.
