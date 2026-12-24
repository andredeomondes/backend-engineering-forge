# Formulário, labels e validação

> **Pergunta central:** como recebo dados da pessoa sem confiar neles — e dizendo claramente o que está errado?

## Ideia central

Formulário é a porta de entrada de dados do mundo externo, e dado externo é **sempre suspeito**. O navegador ajuda com controles prontos e validação nativa (`required`, `type="email"`, `minlength`), mas isso é **conforto, não segurança**: quem quiser manda qualquer coisa direto para o servidor. A validação de verdade acontece no servidor; a do navegador só melhora a experiência.

## Modelo mental

```mermaid
flowchart LR
  S[submit] --> V{Título de 1 a 80?}
  V -->|não| E["aria-invalid + mensagem ligada + foco no campo"]
  V -->|sim| D[desabilita o botão]
  D --> R{Servidor aceitou?}
  R -->|sim| L[limpa e avisa]
  R -->|não| M[mostra o motivo e mantém o texto digitado]
```

```text
<form> ─ submit ─▶ validar ─ erro ─▶ mostrar mensagem junto do campo
                       └─ ok ──▶ enviar / usar os dados
```

- **`<label for="id">`** liga o texto ao campo: clicar no texto foca o campo e leitores de tela anunciam o nome.
- Validação em duas camadas: **nativa** (rápida) e **sua** (regras do negócio, mensagens claras).
- Mensagem de erro ao lado do campo, ligada por `aria-describedby`, e com `aria-invalid="true"` no campo errado.

## Na prática

```html
<form id="cadastro" novalidate>
  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" required autocomplete="email">
  <p id="email-erro" role="alert"></p>
  <button type="submit">Enviar</button>
</form>
```

```js
const form = document.querySelector("#cadastro");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const dados = new FormData(form);
  const email = String(dados.get("email") ?? "").trim();
  const erro = document.querySelector("#email-erro");
  erro.textContent = email.includes("@") ? "" : "Informe um e-mail válido.";
  if (!erro.textContent) console.log("enviar", { email });
});
```

> [!ATENCAO]
> `event.preventDefault()` impede o envio padrão (recarregar a página). Sem ele, o formulário navega antes de você validar.

> [!DICA]
> Escreva a mensagem dizendo **o que fazer** ("Informe um e-mail válido"), não o que falhou ("Campo inválido").

## Como fica a tela

![Abrir chamado: erro no campo, envio em andamento e falha de rede](../../telas/ticketatlas-abrir.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f28/f28-form/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f28-form
```

## Erros comuns

- Placeholder no lugar de label.
- Validar só no navegador e confiar nos dados no servidor.
- Erro genérico no topo da página, longe do campo.
- Esquecer `trim()` e aceitar campo só com espaços.

## Teste-se

1. Por que a validação do navegador não basta?
2. O que `<label for>` entrega ao usuário e à acessibilidade?
3. Para que serve `FormData`?

## Para registrar no seu resumo

- Todo dado externo é suspeito; o servidor valida sempre.
- Label em todo campo; erro junto do campo e acionável.
- `preventDefault` no submit para controlar o fluxo.

## Gabarito

1. Porque pode ser desligada ou contornada (requisição direta); o servidor sempre valida de novo.
2. Clicar no rótulo foca o campo, e o leitor de tela anuncia o nome do campo.
3. Ler todos os campos do formulário de uma vez, pelos `name`, sem buscar cada um no DOM.
