# Exercício · Formulário, labels e validação

Escreva `ligarFormulario(form, enviar)` para o formulário de abertura da tela da aula. O HTML está no teste.

- No envio, impeça o recarregamento e valide o título: 1 a 80 caracteres, sem os espaços das pontas.
- **Inválido:** `aria-invalid="true"` no campo, mensagem em `#titulo-erro` dizendo o que fazer, foco no campo e nada enviado.
- **Válido:** limpa o erro, desabilita o botão e chama `enviar({ title })`. Dois envios seguidos mandam **um** pedido.
- **Sucesso:** limpa o campo e escreve `Chamado aberto` em `[role=status]`.
- **Falha:** a mensagem do erro vai para `#titulo-erro`, e o texto digitado **continua** lá. O botão volta nos dois casos.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f28-form
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. O usuário escreveu um texto longo e a rede caiu. O que ele não pode perder?
2. `form.elements.title` acha o campo pelo `name`. Use `try`, `catch` e `finally`.
3. Confira `botao.disabled` no começo do envio, porque a tecla Enter não passa pelo clique.

## Leve para o projeto

O componente React da Plateia cumpre exatamente estas regras.
