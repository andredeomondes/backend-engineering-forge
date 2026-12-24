# JS no navegador, DOM e eventos de clique

> **Pergunta central:** como o JavaScript enxerga a página e reage ao que a pessoa faz?

## Ideia central

O navegador transforma o HTML numa árvore de objetos chamada **DOM** (*Document Object Model*). Seu JavaScript não edita o texto do HTML: ele **consulta e altera essa árvore**, e o navegador redesenha a tela. A pessoa interage — clique, tecla, digitação — e o navegador dispara **eventos**; seu código registra **ouvintes** (*listeners*) para reagir.

Fluxo de qualquer interface: **estado → tela → evento → novo estado → tela**.

## Modelo mental

```mermaid
sequenceDiagram
  actor U as Usuário
  participant B as botão Assumir
  participant L as lista (um só ouvinte)
  participant D as DOM
  U->>B: clique
  B->>L: o evento sobe (bubbling)
  L->>L: closest acha o botão e o data-id
  L->>D: atualiza só aquele item
```

```text
HTML ──parse──▶ árvore DOM ──JS lê/altera──▶ tela redesenhada
                    ▲
        evento (click) sobe pela árvore até o ouvinte
```

- `document.querySelector("#id")` devolve **um** elemento (ou `null`); `querySelectorAll` devolve vários.
- `elemento.textContent = "…"` troca o texto com segurança. `innerHTML` interpreta HTML e abre brecha para injeção se vier de fora.
- Eventos **borbulham**: um clique no botão também passa pelos pais. Isso permite *delegação de eventos*: um ouvinte no pai atende vários filhos.

## Na prática

```js
const botao = document.querySelector("#incrementar");
const resultado = document.querySelector("#resultado");
let cliques = 0;

botao.addEventListener("click", () => {
  cliques += 1;
  resultado.textContent = `Cliques: ${cliques}`;
});
```

Separe **estado** (a variável `cliques`) de **exibição** (o `textContent`). Uma função `render()` que desenha a tela a partir do estado evita telas fora de sincronia:

```js
function render() { resultado.textContent = `Cliques: ${cliques}`; }
```

> [!ATENCAO]
> `querySelector` roda quando a linha executa. Se o script carrega antes do HTML, devolve `null`. Use `<script type="module">` (adiado por padrão) ou coloque o script no fim do `body`.

> [!DICA]
> Prefira `addEventListener` a `onclick="…"` no HTML: separa estrutura e comportamento e permite vários ouvintes.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f28/f28-dom-events/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f28-dom-events
```

## Erros comuns

- Tratar `querySelector` como se nunca falhasse (`null.addEventListener` quebra).
- Guardar o estado **no DOM** (ler o número do texto da tela) em vez de numa variável.
- Montar HTML concatenando texto do usuário em `innerHTML`.
- Registrar o mesmo ouvinte várias vezes ao rechamar a função.

## Teste-se

1. Qual a diferença entre `textContent` e `innerHTML`?
2. O que é borbulhamento e como ele permite delegação de eventos?
3. Por que separar estado de exibição?

## Para registrar no seu resumo

- DOM = árvore viva; JS a altera.
- Evento → ouvinte → atualiza estado → `render()`.
- `textContent` por padrão; `innerHTML` só com conteúdo confiável.

## Gabarito

1. `textContent` trata tudo como texto (seguro). `innerHTML` interpreta HTML, e com dado do usuário abre XSS.
2. O evento sobe do elemento clicado até os ancestrais; um único ouvinte no pai atende todos os filhos, inclusive os criados depois.
3. O estado é a fonte da verdade e a tela é desenhada a partir dele; assim a tela nunca diverge do dado e fica fácil testar.
