# Ponte de navegador antes de React

A Fase 28 ocupa 14 sessões, dias 43–56 do roteiro. Aprenda a montar uma
interface pequena e observe como o código altera o que aparece na tela.
Na árvore, ela aparece antes de TypeScript/React. Java/Spring continua como
backend principal e TypeScript/NestJS como segunda stack.

Você pode começar hoje pela primeira aula da ponte, em paralelo à prática
de SQL atual, e retomar a ordem do roteiro quando chegar ao bloco. Use um
projeto guiado no fim de semana para praticar o tema da semana. Pare o vídeo,
preveja o próximo passo e faça uma variação sozinho. Registre a evidência no
diário. Aulas em vídeo são apoio opcional.

Os dias 43–45 estão preparados abaixo. Os demais têm objetivo e critério
de aceite e ganham material detalhado quando você se aproximar deles.
Nenhuma implementação do jogo foi fornecida.

## Dia 43 — HTML semântico: estrutura da página

**Classificador:** React e web. **Prática preparada.**

HTML descreve a estrutura e o significado do conteúdo. Título, instruções,
botões e resultado têm papéis diferentes. Pense numa ficha de atendimento:
cada campo tem um propósito que ajuda uma pessoa a entender como preencher.

Crie uma pasta pessoal em `labs/browser-foundations` quando for praticar.
Prepare `index.html`, `styles.css` e `main.js` por conta própria. Neste dia,
escreva apenas o HTML do jogo, com idioma, título da página, conteúdo principal,
uma explicação, três botões de escolha e um espaço de resultado. Use elementos
semânticos e deixe claro qual ação cada botão representa.

```text
Documento
 └─ Conteúdo principal
     ├─ Título e instruções
     ├─ Escolhas: pedra / papel / tesoura
     └─ Resultado da rodada
```

**Onde aplicar:** a mesma estrutura serve para a página de detalhes de um
chamado. Confira o título da aba e a árvore de elementos no inspetor.

**Antes de tentar:** qual é a diferença entre um botão e um texto que parece
clicável? Onde o leitor encontraria a instrução da página?

**Aceite:** a página abre no navegador, apresenta título, instruções e escolhas.
Você consegue localizar cada elemento no inspetor e navegar até os botões por
Tab. Os botões ainda não precisam executar ações.

**Dicas progressivas:** 1. Desenhe os quatro grupos em papel antes de escrever.
2. Procure elementos que descrevem título, conteúdo principal e ação.
3. Compare sua árvore com o esquema acima e revise o texto de cada botão.

**Resumo A4:** desenhe sua árvore HTML e escreva o propósito de três elementos.
Anote a diferença entre estrutura e aparência.
[Leitura de HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content).



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [01:07:32](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=4052s) → **parar em 01:51:06**. Revisão de HTML/CSS e console. Escrever estrutura e estilos do jogo; esta revisão não substitui as aulas da ponte.

## Dia 44 — CSS essencial e box model

**Classificador:** React e web. **Prática preparada.**

CSS seleciona elementos e define como eles aparecem. Cada caixa tem conteúdo,
padding, borda e margin. Pense numa ficha com texto, margem interna, contorno
e espaço até a próxima ficha. O inspetor permite observar esses espaços.

Aplique o CSS em arquivo separado à página do dia 43. Use seletores simples,
cores com contraste, tamanho legível e espaçamento consistente. Teste uma
mudança de padding e outra de margin e observe qual região mudou.

```text
margin ─ espaço fora da borda
  borda
    padding ─ espaço entre borda e conteúdo
      conteúdo
```

**Onde aplicar:** no formulário de chamados, padding deixa os campos mais
confortáveis e margin separa instruções e grupos.

**Antes de tentar:** como distinguir distância entre duas caixas de distância
entre o texto e a borda da própria caixa?

**Aceite:** arquivo CSS carregado, três regiões identificadas no box model
do inspetor, texto legível e resultado com espaço para crescer.

**Dicas progressivas:** 1. Mude uma propriedade de cada vez.
2. Se não aparecer mudança, confira se o seletor atinge o elemento.
3. No inspetor, localize a regra aplicada e identifique se foi sobrescrita.

**Resumo A4:** desenhe a caixa e registre sua hipótese, propriedade alterada
e resultado. [Leitura de CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics).



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [01:07:32](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=4052s) → **parar em 01:51:06**. Revisão de HTML/CSS e console. Escrever estrutura e estilos do jogo; esta revisão não substitui as aulas da ponte.

## Dia 45 — Layout responsivo e uso por teclado

**Classificador:** React e web. **Prática preparada.**

Flexbox organiza elementos em um eixo e Grid organiza linhas e colunas.
Escolha uma abordagem para distribuir os botões. Pense numa bancada com
espaço limitado: quando ela encolhe, as peças precisam continuar acessíveis.

Ajuste o grupo de escolhas para caber tanto em tela estreita quanto larga.
Preserve a ordem do HTML e um indicador de foco visível. Teste a 360 e 1280
pixels. Use Tab e confirme que identifica qual botão está focado.

**Onde aplicar:** lista e ações do TicketAtlas devem caber no celular e em
desktop sem cortar controles.

**Aceite:** botões sem sobreposição ou rolagem horizontal nas duas larguras.
O foco aparece por teclado. Explique a escolha entre Flexbox e Grid.

**Dicas progressivas:** 1. Verifique a largura total incluindo padding e gap.
2. Experimente quebra de linha ou colunas adaptáveis.
3. Use o modo responsivo do inspetor e compare a caixa que excedeu a largura.

**Resumo A4:** desenhe os dois layouts e indique ordem do conteúdo, gap e foco.

## Dia 46 — JavaScript no navegador

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Conecte um arquivo JS à página, observe console e carregamento com defer. Compare o ambiente do navegador com Node.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.

## Dia 47 — DOM: ler e alterar a página

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Selecione a área de resultado e altere seu textContent. Faça a página mostrar uma mensagem a partir de um dado.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [05:25:46](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=19546s) → **parar em 06:38:51**. Ler e atualizar a página. Mostrar a escolha do jogador e uma mensagem no DOM.

## Dia 48 — Eventos de clique

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Associe uma ação a cada escolha e mostre qual botão foi usado. Teste também com teclado.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [05:25:46](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=19546s) → **parar em 06:38:51**. Ler e atualizar a página. Mostrar a escolha do jogador e uma mensagem no DOM.

## Dia 49 — Jogo: regra de uma rodada

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Escreva uma função que receba as duas escolhas e devolva empate, vitória ou derrota. Teste as nove combinações sem envolver a tela.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [05:25:46](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=19546s) → **parar em 06:38:51**. Ler e atualizar a página. Mostrar a escolha do jogador e uma mensagem no DOM.

## Dia 50 — Jogo: conectar escolha e resultado

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Sorteie a escolha do computador e conecte a regra da rodada à interface. Registre escolha e resultado para depurar.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [06:38:51](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=23931s) → **parar em 07:42:28**. Integrar comportamento e aparência. Conectar rodada, placar e reinício usando a regra escrita por você.

## Dia 51 — Jogo: placar e reinício

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Mantenha o placar em um objeto e atualize a tela após cada rodada. Reinicie estado e resultado com um botão.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [06:38:51](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=23931s) → **parar em 07:42:28**. Integrar comportamento e aparência. Conectar rodada, placar e reinício usando a regra escrita por você.

## Dia 52 — Formulários e validação

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Crie um formulário de chamado com label, título obrigatório e mensagem de erro. Trate submit e preserve o que foi digitado após rejeição.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [06:38:51](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=23931s) → **parar em 07:42:28**. Integrar comportamento e aparência. Conectar rodada, placar e reinício usando a regra escrita por você.

## Dia 53 — Lista de chamados com DOM

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Renderize um array sintético com createElement e textContent. Teste título com caracteres especiais e uma lista vazia.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [09:28:26](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=34106s) → **parar em 10:58:57**. Callbacks e eventos. Implementar eventos da lista; no dia 21 consultar apenas callbacks, retomando DOM na ponte.

## Dia 54 — Consumo de API com fetch

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Use a API Express local do TicketAtlas. Mostre carregamento, sucesso e erro; verifique response.ok e observe a aba Network.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [09:28:26](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=34106s) → **parar em 10:58:57**. Callbacks e eventos. Implementar eventos da lista; no dia 21 consultar apenas callbacks, retomando DOM na ponte.

## Dia 55 — Formulário conectado à API

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Envie um chamado, trate validação da API e atualize a lista. Explique por que validar no cliente e no servidor.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [20:30:57](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=73857s) → **parar em 21:12:47**. Consumir API com Promise e fetch. Tratar uma resposta HTTP de erro na lista de chamados.

## Dia 56 — Transferência para React

**Estado:** objetivo catalogado. A aula detalhada será preparada perto da sessão.

**Objetivo e aceite:** Refaça sozinho uma pequena mudança na versão DOM. Desenhe entrada, estado e renderização e explique como isso prepara componentes e estado em React.

**Resumo A4 planejado:** explique o conceito, desenhe entrada, estado e saída,
e guarde uma previsão comparada com o comportamento observado.



**Vídeo de apoio — início e parada:** use um recorte por vez no bloco de teoria; retome nas revisões se não terminar.

- **SuperSimpleDev — JavaScript:** [21:12:47](https://www.youtube.com/watch?v=EerdGm-ehJQ&t=76367s) → **parar em 22:14:09**. Reescrever o fluxo com async/await. Tratar rejeição e conferir o estado de carregamento; encerrar antes da conclusão do curso.

