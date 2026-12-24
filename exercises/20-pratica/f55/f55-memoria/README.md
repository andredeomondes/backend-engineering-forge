# Exercício · Memória simples no PostgreSQL: lembrar, mostrar e apagar

Escreva `criarMemoria(db, relogio)` sobre um PostgreSQL embutido. A tabela `memorias` tem `user_id`, `chave`, `valor`, `expira_em`, com chave primária (`user_id`, `chave`); `consentimentos` tem `user_id` e `tipo`.

- `CHAVES`, já pronta, diz os valores aceitos e o tipo de cada chave: `comum` ou `sensivel`.
- `lembrar(userId, chave, valor)` devolve `"guardada"`, `"recusada"` (chave ou valor fora da lista) ou `"sem permissão"`: a pessoa precisa ter o consentimento daquele tipo. Guardar de novo troca o valor e renova o prazo de 180 dias.
- `listar(userId)` devolve `[{ chave, valor }]` em ordem alfabética, sem as vencidas (`expira_em <= agora`).
- `esquecer(userId, chave?)` apaga uma ou todas e devolve quantas apagou.
- `revogar(userId, tipo)` tira o consentimento **e** apaga as memórias daquele tipo, na mesma transação.
- `contexto(userId)` devolve o texto para o prompt, como `"Preferências: acessibilidade=cadeira de rodas; lugar=corredor"`, ou `""` sem memórias.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f55-memoria
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a pessoa tira a permissão, o que deve acontecer com o que já foi guardado?
2. `Object.hasOwn(CHAVES, chave)` evita aceitar `constructor` como chave.
3. `INSERT ... ON CONFLICT (user_id, chave) DO UPDATE SET ...`; em `revogar`, use `chave = ANY($2)` com as chaves do tipo.

## Leve para o projeto

É a primeira versão da memória na Plateia v4. O Mem0 da próxima aula só fica se ganhar dela.
