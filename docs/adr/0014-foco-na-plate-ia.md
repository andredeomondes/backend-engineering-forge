# 0014 · Foco na plate.ia

**Status:** aceito em 24/12/2026. Ajusta o [ADR 0012](0012-quatro-blocos-plateia.md) e o [ADR 0013](0013-plate-ia-para-cada-pessoa.md).

## Contexto

O app mostrava coisa demais: quatro projetos grandes depois do principal, 24 fases pausadas na barra lateral e 644 sessões
de algoritmos em lista. A meta combinada eram 40 problemas. A plate.ia tinha só uma linha sobre teste de carga.

## Decisão

1. **Um projeto só: a plate.ia.** NotaCerta, PatchLab, DiárioVivo e RotaViva vão para "Ideias guardadas". Nada foi apagado.
2. **Barra lateral enxuta:** os quatro blocos, a plate.ia e a DSA. O que já foi concluído vira uma linha. Conteúdo pausado
   fica dobrado no fim da página Trilha.
3. **DSA com 40 problemas essenciais**, em 10 padrões, na ordem de dificuldade. As 644 sessões viram banco opcional para a
   maratona. A unidade antiga em JavaScript (`dsa-01`) saiu da trilha e continua em Praticar.
4. **Carga e testes de ponta a ponta entram na plate.ia.** Três roteiros prontos, uma aula com exercício e um resultado
   publicado. A plate.ia passa de 77 h para 80 h, e a trilha, de 247 h para 251 h.

## Consequências

- Os IDs e o progresso não mudam. `f13-testes-carga` foi da fase `f13` para a `f10`, com a aula junto.
- Um projeto guardado só volta se uma vaga desejada pedir ou se uma pessoa trouxer o problema.
