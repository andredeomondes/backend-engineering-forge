# 0013 · plate.ia: IA para cada pessoa, suporte e novo visual

**Status:** aceito em 24/12/2026. Ajusta o [ADR 0012](0012-quatro-blocos-plateia.md).

## Contexto

O assistente ajudava só quem compra. Quem organiza e quem administra usavam telas comuns, sem IA, e as telas
dos projetos não tinham um padrão visual.

## Decisão

1. **O nome é plate.ia.** A pasta continua `24-plateia`, e os IDs não mudam, para não perder progresso.
2. **Uma versão a mais, a v5 (12 h):** copiloto de quem organiza, suporte com IA e pessoa, e assistente do admin. O
   projeto passa de 65 h para 77 h, e a trilha, de 235 h para 247 h.
3. **A v5 pode vir antes da v4.** Se o tempo apertar, copiloto e suporte valem mais na entrevista do que Mem0.
4. **Toda IA propõe, e uma pessoa confirma.** O assistente do admin nem propõe: só lê.
5. **Cada pessoa tem o próprio chat.** O suporte humano só vê a conversa que foi passada para ele.
6. **Pôsteres:** filme busca a capa no TMDB, com crédito; peça usa o arquivo enviado pelo grupo. No repositório ficam só
   cartazes em domínio público, com fonte em [CREDITOS.md](../telas/cartazes/CREDITOS.md).
7. **Um padrão visual para todos os projetos com tela:** fundo escuro em degradê, letra condensada nos títulos, ícone de
   duas cores e botão com ícone separado. Cada projeto tem a sua cor.

## Alternativas recusadas

- Baixar capas de filmes atuais para o repositório: são obras protegidas. Pela API, a imagem vem do TMDB, com crédito.
- IA que age sozinha para quem organiza: um erro muda preço ou avisa o público errado.
- Um chat único para todos os papéis: mistura permissões e facilita vazamento.

## Consequências

- Mais 12 h, um papel novo (`support`) e 5 testes de aceite na v5, mais um na v2.
- Uso comercial do TMDB exige acordo com eles. Enquanto for estudo e portfólio, o uso é gratuito.
