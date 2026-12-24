# Formulários com validação

> **Pergunta central:** como aceito dados de quem digita, mostro o erro certo no campo certo e só envio quando está válido?

## Ideia central

Um formulário controlado guarda o valor de cada campo no estado e mostra **o estado**, não o DOM. Validar é transformar entrada desconhecida em dado confiável, com uma mensagem por problema. A mesma regra precisa existir no **servidor**, porque o navegador pode ser contornado. No cliente ela serve para dar retorno rápido. Com TypeScript e Zod, a regra é escrita uma vez e o tipo sai dela.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> Editando
  Editando --> Invalido: submit com erro
  Invalido --> Editando: corrige o campo
  Editando --> Enviando: submit válido
  Enviando --> Sucesso: 201
  Enviando --> ErroServidor: 400 / 500
  ErroServidor --> Editando: mostra a mensagem do servidor
  Sucesso --> [*]
```

- Valide no **submit** (e, se quiser, ao sair do campo), não a cada tecla com mensagem agressiva.
- A mensagem fica **ao lado do campo** e é ligada a ele (`aria-describedby`), para leitores de tela.
- Desabilite o botão enquanto envia, para evitar envio duplo.

## Na prática

```tsx
import { z } from "zod";

const TicketInput = z.object({
  title: z.string().trim().min(1, "Escreva um título").max(80, "Use até 80 caracteres"),
});
type TicketInput = z.infer<typeof TicketInput>; // { title: string }

function TicketForm({ onCreate }: { onCreate: (input: TicketInput) => Promise<void> }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = TicketInput.safeParse({ title });
    if (!parsed.success) return setError(parsed.error.issues[0].message);
    setSending(true);
    try { await onCreate(parsed.data); setTitle(""); setError(""); }
    catch (caught) { setError(caught instanceof Error ? caught.message : "Falha ao enviar"); }
    finally { setSending(false); }
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="title">Título</label>
      <input id="title" value={title} onChange={(e) => setTitle(e.target.value)}
        aria-invalid={Boolean(error)} aria-describedby="title-error" />
      {error && <p id="title-error" role="alert">{error}</p>}
      <button disabled={sending}>{sending ? "Enviando…" : "Abrir chamado"}</button>
    </form>
  );
}
```

1. Um `label` por campo, ligado pelo `htmlFor`.
2. `safeParse` em vez de `parse` para não estourar exceção no fluxo normal.
3. Mostre a mensagem do servidor quando ele recusar (o 400 também é retorno útil).
4. Teste as fronteiras: vazio, só espaços, 80 e 81 caracteres.

> [!DICA]
> No TicketAtlas, a mesma regra do `parseTicketInput` do `ts-09` vale aqui. Compare as duas e mantenha as mensagens coerentes.

> [!ATENCAO]
> Validar só no front é decoração. O servidor sempre valida de novo.

## Como fica a tela

![Abrir chamado: erro no campo, envio em andamento e falha de rede](../../telas/ticketatlas-abrir.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f06-formularios-validacao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f06-formularios-validacao
```

## Erros comuns

- Mensagem genérica ("Erro") sem dizer o que corrigir.
- Esquecer `preventDefault` e recarregar a página.
- Não tratar o estado de envio e permitir clique duplo.
- Regra diferente no cliente e no servidor.

## Teste-se

1. Por que a validação precisa existir no servidor também?
2. O que `z.infer` economiza?
3. Que casos de fronteira o título de 1 a 80 caracteres pede?

## Para registrar no seu resumo

- Campo controlado + validação no submit + mensagem no campo.
- Uma regra (Zod) → tipo e validação.
- Estados: editando, inválido, enviando, sucesso, erro do servidor.

## Gabarito

1. Porque a validação do navegador pode ser contornada; o servidor é quem protege os dados.
2. Escrever o tipo à mão: o tipo vem do schema e nunca diverge da validação.
3. Vazio, só espaços, 1 caractere, exatamente 80, 81 e espaços nas pontas que devem ser removidos.
