# Exercício · HTML semântico: botões, instruções e resultado

Escreva `pagina.html`, a lista de chamados da tela mostrada na aula, sem CSS e sem JavaScript.

- `lang="pt-BR"`, `<title>` e a meta de `viewport`.
- `header` com `nav`; um único `main` com um único `h1` "Chamados".
- Dois ou mais chamados numa lista, cada um num `article` com título `h2`, um texto de status e um link para o detalhe. O texto do link precisa fazer sentido sozinho: nada de "clique aqui".
- Um **botão** "Abrir chamado". Botão faz uma ação, link leva a outra página.
- A data num `<time>` com `datetime`.

Depois abra a página no navegador e percorra tudo só com a tecla Tab.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f28-html
```

Você edita só `pagina.html`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a página fosse lida em voz alta, daria para entender onde você está?
2. Não pule nível de título: `h1` e depois `h2`.
3. Todo `button` fora de formulário leva `type="button"`.

## Leve para o projeto

É o esqueleto das telas de React da Plateia.
