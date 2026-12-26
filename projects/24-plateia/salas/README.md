# Modelos de sala

Seis salas prontas, no formato que `POST /venues/:id/rooms` recebe. Uma sala é **dado**, e não código: cada cadeira diz o
setor, a fila, o número, o lugar no desenho, o ângulo e o tipo. O mesmo componente de tela desenha todas.

| Arquivo | Formato | Lugares | Quando usar |
|---|---|---|---|
| `cinema.json` | `cinema` | 198 | sala de shopping: dois corredores, faixa VIP e fila de casal |
| `sala-pequena.json` | `cinema` | 60 | cineclube ou sala VIP |
| `palco-italiano.json` | `italian` | 288 | teatro com plateia em curva, balcão e camarotes |
| `arena.json` | `arena` | 232 | palco no meio, público dos quatro lados |
| `semiarena.json` | `thrust` | 140 | palco que avança, público em três lados |
| `mesas.json` | `tables` | 48 | café-teatro, com mesas de quatro |

![Escolher o formato](../../../docs/telas/plateia-modelos-sala.png)

| Campo | O que é |
|---|---|
| `section` | setor; é dele que sai o preço |
| `row` e `number` | juntos, formam o rótulo do ingresso, como `F9` |
| `x`, `y` | centro da cadeira no desenho |
| `angle` | giro em graus, para a cadeira olhar o palco |
| `kind` | `common`, `wheelchair`, `companion` ou `reduced` |

**Lugares reservados.** O [Decreto 9.404/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/d9404.htm)
pede, em salas de até mil lugares, 2% de espaços para cadeira de rodas e 2% de assentos para pessoas com deficiência ou
mobilidade reduzida, com acompanhante ao lado. A API conta e avisa em `missing`. Ela não aprova a sala: isso é com quem fez o
projeto do prédio.

São desenhos de exemplo. Para uma sala de verdade, parta de um deles e confira cadeira por cadeira.
