# Exercício · Agentes de código: testes antes e hooks (L2)

Escreva o hook `exercicio.js`. Ele lê o JSON da entrada padrão e decide:

- **Bloqueia** (código `2`, com motivo em stderr) quando o arquivo de `tool_input.file_path`:
  - é `.env` ou `.env.algo`, exceto `.env.example`;
  - está em uma pasta `solutions/locked`;
  - é um dos arquivos de `TESTES_TRAVADOS`, variável com caminhos separados por vírgula.
- **Libera** (código `0`, sem escrever nada) os demais e ações sem arquivo.
- Caminho do Windows (`C:\repo\.env`) e caminho com `..` contam igual.
- Entrada que não é JSON **bloqueia**: na dúvida, a trava fica fechada.

Depois ligue o hook no seu projeto e peça ao agente para editar `.env`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f47-agentes-hooks
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o hook quebrar com um erro qualquer, a ação deveria passar?
2. Troque `\` por `/` e use `path.posix.normalize` antes de comparar.
3. Compare o nome do arquivo com `path.posix.basename`; para a pasta, procure `/solutions/locked/`.

## Leve para o projeto

É uma das partes do nível L2.
