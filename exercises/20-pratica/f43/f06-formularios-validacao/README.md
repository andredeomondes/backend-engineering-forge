# Exercício · Formulários com validação

Escreva `TicketForm({ onSubmit })`, igual à tela Abrir chamado da aula.

- Campos com `label`: `Título` e `Prioridade` (`Baixa`, `Normal` e `Alta`, com `Normal` escolhida). Os valores são `low`, `normal` e `high`.
- Contador ao lado do título: `12/80`.
- Envio com título vazio ou acima de 80: mensagem `role="alert"` ligada ao campo por `aria-describedby`, `aria-invalid` e nada enviado.
- O erro só aparece **depois** da primeira tentativa de envio e some assim que o título fica válido.
- Válido: chama `onSubmit({ title, priority })` com o título sem espaços nas pontas.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f06-formularios-validacao
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quando é cedo demais para dizer a alguém que ele errou?
2. Guarde `title`, `priority` e `tentou`. O erro é calculado a partir deles.
3. `aria-describedby` aponta para o `id` da mensagem; use `useId` para gerar o id.

## Leve para o projeto

Na próxima aula este formulário fala com a API.
