# Exercício · Job com hora marcada: soltar o lugar que ninguém confirmou

Escreva `criarExpiracao({ fila, repo, relogio })`, com a fila e o repositório recebidos de fora.

- `agendar({ id, ate })` chama `fila.add("conferir", { reservaId: id }, { jobId, delay, removeOnComplete: true })`. O `jobId` é `reserva-ID-MILISSEGUNDOS`, com o prazo em milissegundos. O `delay` nunca é negativo.
- `processar(job)` lê `repo.buscar(id)` e devolve:
  - `"ignorada"` se a reserva não existir ou não estiver mais `held`;
  - `"adiada"` se ainda não venceu: agenda de novo para o prazo atual;
  - `"solta"` se venceu e `repo.soltar(id, ate)` devolveu `true`; se devolveu `false`, alguém mudou no meio, então `"ignorada"`.
- `varrer()` chama `repo.vencidas(agora)` e solta cada uma. Erro em uma não para as outras. Devolve quantas soltou.
- `relogio()` devolve um `Date`. Venceu quando `ate <= agora`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f46-reserva-expira
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que `soltar` precisa conferir de novo, dentro do banco, para não atropelar uma renovação?
2. Por isso ele recebe o prazo que você leu: `UPDATE ... WHERE id = $1 AND held_until = $2 AND status = 'held'`.
3. Em `varrer`, um `try/catch` por reserva; some só quando `soltar` devolver `true`.

## Leve para o projeto

Roda no `worker.ts` da Plateia, ao lado do lembrete do evento.
