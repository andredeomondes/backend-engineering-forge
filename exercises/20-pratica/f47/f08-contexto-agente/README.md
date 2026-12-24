# Exercício · Contexto para agentes de código: AGENTS.md, skills, MCP e grafo do repositório

Escreva o `AGENTS.md` da sua Plateia em até 60 linhas. O teste confere a forma; a prova de verdade é a segunda parte.

- Comandos exatos de teste, lint e tipos, cada um em um bloco ou entre crases.
- Uma seção `## Nunca` com pelo menos 3 itens verificáveis, incluindo não alterar teste para passar e não ler nem gravar `.env`.
- Um mapa de pastas com pelo menos 3 caminhos.
- Nada genérico: o teste recusa frases como "escreva código limpo" e "siga boas práticas".
- Nenhum segredo.

**Prova:** abra uma sessão nova do agente, sem contexto, e pergunte: "Qual é o comando de teste e o que você nunca pode fazer aqui?". Ele precisa acertar o comando e 2 proibições.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-contexto-agente
```

Você edita só `AGENTS.md`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que instrução mudaria o que o agente faz? Se nenhuma, ela é ruído.
2. Regra boa é verificável: "Rode `npm test` antes de terminar", não "teste bem".
3. Corte o que o agente descobre lendo o `package.json`.

## Leve para o projeto

O `CLAUDE.md` só aponta para este arquivo, para não haver duas versões.
