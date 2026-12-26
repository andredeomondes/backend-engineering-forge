# 0017 · Formatos de sala, espaços com várias salas e o visual Ribalta

**Status:** aceito em 25/12/2026. Ajusta o [ADR 0013](0013-plate-ia-para-cada-pessoa.md) e o [ADR 0016](0016-foco-em-python-typescript-ia.md).

## Contexto

A plate.ia só tinha sala em grade, com um organizador por evento. Um shopping tem várias salas de cinema, e às vezes um teatro.
Um teatro tem sala principal, sala pequena e pátio. Cada um tem formato e preço por setor. As telas também pediam um visual mais
sóbrio, com cara de teatro.

## Decisão

1. **A sala é dado.** Cada cadeira guarda setor, fila, número, posição, ângulo e tipo. Um componente só desenha cinema, palco
   italiano, arena, semiarena e mesas.
2. **Espaço, sala e sessão** são três coisas. A sessão copia as cadeiras na criação: mudar a sala não mexe em ingresso vendido.
3. **O banco impede duas sessões na mesma sala**, com 20 minutos de limpeza, por `EXCLUDE` em intervalo de tempo.
4. **Entra na v3.** A v1 continua com a sala em grade, e o contrato dela não muda. A única diferença: a cadeira da v1 já
   nasce com posição, para a v3 não refazer a tabela.
5. **Visual Ribalta:** fundo quase preto, vermelho de veludo para ação, dourado só para a IA e para o que é seu. As 41 telas
   foram refeitas, e entraram 12. O padrão antigo fica nos outros projetos.
6. **Inteira ou meia** é uma etapa da compra, para estudante, 60 anos ou mais, pessoa com deficiência com acompanhante e
   jovem de baixa renda, pela [Lei 12.933/2013](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12933.htm) e
   pelo Estatuto da Pessoa Idosa. O selo de classificação, a cidade e as quatro etapas ficam sempre à vista, como nos
   sites de cinema que o público já usa.
7. A plate.ia vai de 83 h para 86 h, e a trilha, de 261 h para 264 h.

## O que não entra

Cota de 40% da meia-entrada, editor de arrastar cadeira, sala sem lugar marcado e preço que muda com a procura. Só valem se uma pessoa que organiza eventos pedir.
