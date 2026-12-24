# CSS, box model e layout responsivo

> **Pergunta central:** por que o elemento nunca tem o tamanho que eu calculei, e como faço o layout se adaptar a qualquer tela?

## Ideia central

Todo elemento é uma **caixa** com quatro camadas: conteúdo, `padding`, `border` e `margin`. Entender essa caixa explica quase todo "bug de tamanho". O layout moderno usa **Flexbox** (uma dimensão) e **Grid** (duas dimensões) em vez de flutuar ou posicionar tudo na mão, e **unidades relativas** para se adaptar ao espaço disponível.

## Modelo mental

```mermaid
flowchart TB
  subgraph caixa [Uma caixa com box-sizing border-box]
    direction TB
    M[margin · distância das outras] --> B[border]
    B --> P[padding · respiro interno]
    P --> C[conteúdo]
  end
  C --> L["largura declarada = conteúdo + padding + borda"]
```

```text
┌──────────── margin ────────────┐   fora da caixa, afasta vizinhos
│ ┌────────── border ──────────┐ │
│ │ ┌──────── padding ───────┐ │ │   respiro interno
│ │ │        conteúdo        │ │ │
│ │ └────────────────────────┘ │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

- Por padrão `width` mede **só o conteúdo**. Com `box-sizing: border-box`, `width` inclui padding e borda — muito mais previsível.
- **Flexbox**: alinha itens numa linha ou coluna (`display:flex; gap; justify-content; align-items`).
- **Grid**: define linhas e colunas (`display:grid; grid-template-columns`).
- **Responsivo** = o mesmo CSS funciona de 320px a monitores largos, usando `%`, `rem`, `fr`, `minmax()` e *media queries* quando preciso.

## Na prática

```css
*, *::before, *::after { box-sizing: border-box; }

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}

.barra { display: flex; justify-content: space-between; align-items: center; }

@media (max-width: 600px) {
  .barra { flex-direction: column; gap: .5rem; }
}
```

> [!NA PRATICA]
> Comece pelo layout **mobile** (uma coluna) e acrescente regras para telas maiores. É mais simples do que desfazer um layout largo.

> [!DICA]
> `rem` escala com a fonte do usuário; use para texto e espaçamento. Reserve `px` para bordas finas.

## Como fica a tela

![Cores, letras e medidas](../../telas/ticketatlas-medidas.png)

![A mesma lista no celular](../../telas/ticketatlas-celular.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f28/f28-css/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f28-css
```

## Erros comuns

- Esquecer `box-sizing: border-box` e estourar a largura com padding.
- Usar `height` fixo em caixas com texto (o texto transborda).
- Posicionar com `position: absolute` o que Flexbox/Grid resolve.
- Testar só numa largura de tela.

## Teste-se

1. Uma caixa tem `width:200px; padding:20px; border:2px`. Qual a largura total com e sem `border-box`?
2. Quando escolher Flexbox e quando Grid?
3. O que `repeat(auto-fit, minmax(16rem, 1fr))` faz?

## Para registrar no seu resumo

- Caixa: conteúdo, padding, borda, margem.
- `border-box` em tudo.
- Flex para uma dimensão, Grid para duas; mobile primeiro.

## Gabarito

1. Sem `border-box`: 200 + 20 + 20 + 2 + 2 = 244 px. Com `border-box`: 200 px, e o conteúdo encolhe para caber o padding e a borda.
2. Flexbox para alinhar itens numa direção (uma barra, uma linha de botões); Grid para layout em linhas e colunas ao mesmo tempo.
3. Cria quantas colunas couberem, cada uma com pelo menos 16rem, dividindo o espaço que sobra igualmente; em telas estreitas vira uma coluna.
