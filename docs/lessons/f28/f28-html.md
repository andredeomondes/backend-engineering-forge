# HTML semântico: botões, instruções e resultado

> **Pergunta central:** como escrevo uma página que o navegador, o teclado e um leitor de tela entendem — e não só os olhos?

## Ideia central

HTML descreve **significado**, não aparência. Uma `<button>` não é "um retângulo clicável": é um controle que o navegador já sabe focar com Tab, ativar com Enter e Espaço e anunciar como botão para tecnologias assistivas. Quando você usa `<div onclick>` no lugar, perde tudo isso e precisa reconstruir à mão.

**HTML semântico** é escolher a tag que diz *o que* o conteúdo é: título, lista, botão, formulário, região principal.

## Modelo mental

```mermaid
flowchart TB
  B[body] --> H["header · nome do sistema e nav"]
  B --> M["main · um só por página"]
  M --> T[h1]
  M --> S["section com h2 · lista de chamados"]
  S --> L["ul → li → article"]
  B --> F[footer]
```

```text
<main>                 ← o conteúdo principal da página (um por página)
  <h1>                 ← o assunto (um por página)
  <p>                  ← instruções
  <button>             ← uma ação
  <output>/<p role=…>  ← o resultado, que muda depois da ação
```

- Pense em **estrutura primeiro, estilo depois**. Sem CSS, a página já deve fazer sentido.
- Cada elemento interativo precisa ter **nome acessível** (texto visível, `aria-label` ou `<label>`).
- Títulos formam um índice: `h1` → `h2` → `h3`, sem pular níveis só para ficar maior.

## Na prática

```html
<main>
  <h1>Contador de cliques</h1>
  <p id="instrucoes">Clique no botão para aumentar o contador.</p>
  <button type="button" id="incrementar" aria-describedby="instrucoes">Incrementar</button>
  <p id="resultado" role="status">Cliques: 0</p>
</main>
```

- `type="button"` evita que o botão envie um formulário por acidente.
- `role="status"` faz leitores de tela anunciarem a mudança do resultado sem tirar o foco.
- O `id` serve de ponto de ligação para o JavaScript e para o `aria-describedby`.

> [!DICA]
> Teste a página **só com o teclado**: Tab para avançar, Enter para ativar. Se algo não alcança ou não ativa, a semântica está errada.

> [!ATENCAO]
> `<div>` e `<span>` não têm significado nenhum. Use-os quando nenhuma tag semântica servir, não por hábito.

## Como fica a tela

![A lista de chamados que você vai construir](../../telas/ticketatlas-lista.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f28/f28-html/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f28-html
```

## Erros comuns

- Usar `<div>` ou `<a>` sem `href` como botão.
- Pular de `h1` para `h4` porque o `h4` "tem o tamanho certo" (isso é trabalho do CSS).
- Placeholder no lugar de `<label>`: some ao digitar e não é um nome acessível confiável.
- Mais de um `<main>` ou `<h1>` por página.

## Teste-se

1. Por que `<button>` é melhor que `<div onclick>` mesmo estilizando igual?
2. Para que serve `role="status"` no resultado?
3. Qual a diferença entre `<a href>` e `<button>` quanto ao que cada um faz?

## Para registrar no seu resumo

- Semântica = significado; aparência é com CSS.
- Botão faz ação, link navega.
- Todo controle precisa de nome acessível e deve funcionar pelo teclado.

## Gabarito

1. `<button>` já vem com foco pelo teclado, ativação com Enter e espaço e é anunciado como botão; a `div` precisa de tudo isso à mão.
2. Faz o leitor de tela anunciar a mudança do resultado sem tirar o foco de onde a pessoa está.
3. `<a href>` navega para outro endereço; `<button>` executa uma ação na página.
