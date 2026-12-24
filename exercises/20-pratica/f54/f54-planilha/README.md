# Exercício · Importar a planilha do cliente, com erro por linha

Escreva `conferir(texto, ocupados)`, a primeira fase da importação de reservas.

- O texto é CSV com cabeçalho `lugar`, `nome` e `email`, em qualquer ordem. Tire o BOM, se houver. O separador é `;` se o cabeçalho tiver `;`, e senão `,`.
- Aspas duplas protegem separador e quebra de linha; `""` dentro delas é uma aspa. Aceite `\n` e `\r\n`. Linha vazia é ignorada, mas conta na numeração.
- Faltou coluna no cabeçalho: devolva só `{ validas: [], erros: [{ linha: 1, motivo: "falta a coluna X" }] }`, com a primeira que faltar na ordem acima.
- Cada linha válida vira `{ lugar, nome, email }`: sem espaços nas pontas, `lugar` em maiúsculas e `email` em minúsculas.
- Motivos, um por linha, nesta ordem: `"lugar inválido"` (o formato é uma letra e um número de 1 a 99, como `B12`), `"nome vazio"`, `"email inválido"` (precisa de algo antes e depois do `@`, com ponto depois), `"lugar repetido na planilha"` e `"lugar já ocupado"` (está no conjunto `ocupados`).
- `linha` é a linha do arquivo em que o registro **começa**, contando o cabeçalho como 1.
- Só linha válida ocupa o lugar para as próximas.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f54-planilha
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se um campo entre aspas tem uma quebra de linha, em que linha começa o próximo registro?
2. Percorra o texto caractere por caractere, com uma variável `dentro` para as aspas e um contador de linhas.
3. Separe em duas funções: uma devolve registros `{ linha, campos }`; a outra aplica as regras.

## Leve para o projeto

É a tela "Importar planilha" do organizador, na v1.
