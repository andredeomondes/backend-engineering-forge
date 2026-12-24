# Gate do Bloco 3: desligar o provedor e recuperar

> **Pergunta central:** seu sistema continua útil quando a IA cai, e volta sozinho quando ela retorna?

## Ideia central

A pergunta deste gate é simples de fazer e difícil de fingir: **desligue o provedor e use o produto**. Se abrir chamado falhar, a IA virou uma dependência obrigatória. Se abrir funcionar, mas os resumos perdidos nunca aparecerem, a fila só escondeu o problema.

Recuperar exige saber o que ficou para trás. Por isso o estado do resumo mora no banco, e não só na fila: se o Redis for apagado, o banco ainda sabe o que está pendente.

## Modelo mental

```mermaid
sequenceDiagram
  participant V as Varredura (a cada minuto)
  participant DB as PostgreSQL
  participant Q as Fila
  V->>DB: resumos pendentes há mais de 5 min
  DB-->>V: chamados 7, 9 e 12
  loop cada um
    V->>Q: adiciona, com id fixo
  end
  Note over V,Q: job repetido não gera resumo repetido
```

## Na prática

**Roteiro da demonstração, gravada em até 5 minutos:**

1. Mostre um chamado com resumo funcionando.
2. Desligue o provedor: troque a URL ou derrube o falso.
3. Abra 3 chamados. A resposta é 201, e a tela diz que o resumo está a caminho.
4. **Apague a fila** no Redis local, para provar que o banco basta.
5. Religue o provedor e espere a varredura. Os 3 resumos aparecem, um de cada.

**Critérios da etapa:** a demonstração acima, o limite por usuário valendo em duas instâncias e o README publicado.

**Refaça sem IA, em 45 minutos:** a função de recuperação do exercício.

> [!DICA]
> Escreva antes o que espera ver em cada passo. A diferença entre o esperado e o visto é o que você leva para a entrevista.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f47/f47-gate/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f47-gate
```

## Erros comuns

- Guardar o estado do resumo só na fila.
- Varredura que pega tudo de uma vez e derruba o provedor recém-voltado.
- Contar como recuperado o que só entrou na fila.

## Teste-se

1. Por que o estado pendente fica no banco?
2. O que impede dois resumos quando a varredura repete um job?
3. Por que a varredura trabalha em lotes?

## Para registrar no seu resumo

- Abrir chamado não depende da IA.
- Pendente no banco, varredura em lotes, job com id fixo.
- O que esperei e o que vi em cada passo.

## Gabarito

1. Porque a fila pode ser perdida, e o banco é a fonte da verdade.
2. O id fixo do job e um processador que confere se o resumo já existe.
3. Para não sobrecarregar o provedor que acabou de voltar.
