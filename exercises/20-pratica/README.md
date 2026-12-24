# Prática dos quatro blocos

Um exercício para cada item da trilha, na pasta `<fase>/<item>/`. Cada um tem enunciado, três dicas,
código inicial e testes que começam falhando.

## Instalar uma vez

```sh
cd exercises/20-pratica
npm install
uv sync
```

O `uv` só é usado nos exercícios de Python, a partir do Bloco 1. Nada disso muda as dependências do app.

## Fazer um exercício

- **No app:** abra a aula e vá na aba **Exercício**. Dá para editar, salvar e testar ali.
- **No terminal:**

```sh
npm run teste -- f45-revisao-diff
```

Tente por 25 minutos antes de abrir a primeira dica. Nos arquivos `versoes.js` o conteúdo está codificado
de propósito: são as versões que a correção usa para testar o seu teste.

## Bancos e serviços

Os exercícios de SQL usam um PostgreSQL embutido, sem Docker. Os que falam de Redis, RabbitMQ, Kafka e
nuvem treinam a **regra** com substitutos em memória. O serviço de verdade entra nos miniprojetos.
