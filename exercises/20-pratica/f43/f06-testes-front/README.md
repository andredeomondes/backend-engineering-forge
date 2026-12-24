# Exercício · Testes de componente

Escreva o teste de um componente que você não vê. `CloseButton({ ticketId, onClose })` deveria:

1. mostrar o botão `Fechar chamado`;
2. ao clicar, pedir confirmação com os botões `Confirmar` e `Cancelar`, sem chamar `onClose` ainda;
3. em `Confirmar`, chamar `onClose(ticketId)` **uma vez** e mostrar `Fechado`;
4. em `Cancelar`, voltar ao começo sem chamar nada;
5. se `onClose` rejeitar, mostrar a mensagem em `role="alert"`.

Escreva `verificar(CloseButton)`. Ela roda sobre a versão certa, que precisa passar, e sobre quatro com defeito, que precisam falhar. Procure os elementos como uma pessoa procura: pelo papel e pelo nome, não por classe.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f06-testes-front
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que ação do usuário revela cada um dos cinco pontos?
2. `render(...)` devolve `getByRole`, `queryByRole` e `findByRole`. Desmonte no fim de cada cenário.
3. Dê dois cliques seguidos em `Confirmar` e conte as chamadas.

## Leve para o projeto

Um teste assim por componente que muda dados.
