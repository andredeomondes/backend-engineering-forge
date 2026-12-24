# Exercício · Porta única para modelos: troca, limite de gasto e modelo local

Escreva o gateway.

`criarGateway({ rotas, orcamento, registrar })` devolve `{ gerar(empresa, capacidade, texto), gasto(empresa) }`.

- `rotas` liga cada capacidade a uma lista de `{ nome, custoMaximo, chamar(texto) }`. `chamar` devolve `{ texto, custo }`. Custos são inteiros.
- Capacidade que não existe: erro com `codigo: "capacidade"`.
- Erro com `status` 429 ou de 500 para cima, ou com `name` `"TimeoutError"`: tenta o próximo da lista. Outro erro: repassa o original, sem trocar.
- Todos falharam: erro com `codigo: "indisponivel"`.
- `orcamento` é o máximo por empresa. Antes de cada tentativa, se gasto + reservas + `custoMaximo` passar dele, erro com `codigo: "orcamento"`, sem chamar.
- Falhou, a reserva volta. Deu certo, conta o `custo` real. `gasto` devolve só o confirmado.
- `registrar({ empresa, capacidade, modelo, custo, tentativas })` uma vez por sucesso, **sem** o texto.
- `gerar` devolve o texto.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f51-gateway-modelos
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se 20 chamadas começam juntas, em que momento cada uma precisa "ocupar" o orçamento?
2. Entre conferir e reservar não pode haver `await`.
3. Um `Map` por empresa com `{ gasto, reservado }`, e um `finally` que sempre devolve a reserva.

## Leve para o projeto

É o ponto único de saída para IA na Plateia, usado pela API e pelo worker.
