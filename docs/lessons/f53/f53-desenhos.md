# Dois desenhos de arquitetura do Bloco 2

> **Pergunta central:** você consegue desenhar um sistema pequeno, fazer uma conta de carga e defender cada caixa?

## Ideia central

Um desenho de arquitetura é um argumento. Cada caixa existe por causa de um requisito, e cada seta pode falhar. Nesta etapa você faz dois desenhos de treino. Cada um leva cerca de 2 horas. O desenho do **seu projeto**, com o banco e a reserva da plate.ia, fica no quadro da aula `f53-reserva-lugar`. Use a aba **Mapa mental** desta página, que é um quadro do Excalidraw.

## Modelo mental

```mermaid
flowchart LR
  R[Requisitos] --> C[Conta de carga]
  C --> D[Desenho mais simples que atende]
  D --> F[O que acontece se cada peça cair?]
  F --> J[Justificativa e alternativa]
```

## Na prática

### Desenho 1 · Central de chamados (treino)

**Enunciado:** uma empresa com 40 atendentes e 5.000 funcionários vai usar a central de chamados.

- Um funcionário abre, em média, 2 chamados por mês. Cada chamado é lido 15 vezes.
- Metade do movimento do dia cai em 2 horas da manhã.
- Listar chamados responde em até 300 ms no p95.
- Ninguém lê chamado de outra pessoa, exceto atendentes.
- Perder um chamado já confirmado é inaceitável. Ficar 10 minutos fora do ar por mês é tolerável.

**Entregue:** a conta de escritas e leituras por segundo no pico; o desenho do navegador até o banco; onde ficam autenticação e autorização; o que acontece se o banco cair no meio de um `POST`; e uma peça que você decidiu **não** colocar, com o motivo.

### Desenho 2 · Encurtador de URL

**Enunciado:** recebe um endereço longo e devolve um curto, que redireciona.

- 1 milhão de links novos por mês e 100 leituras para cada escrita.
- O redirecionamento responde em até 100 ms no p95.
- Um código nunca pode apontar para dois endereços.
- O dono pode apagar o link, e a mudança vale em até 1 minuto.
- Os links ficam guardados por 5 anos.

**Entregue:** a conta de leituras por segundo e de armazenamento em 5 anos; o tamanho do código e por que não falta combinação; o desenho; como você garante que dois pedidos simultâneos não recebem o mesmo código; e como o cache respeita o prazo de 1 minuto.

### Como fazer cada um

1. 10 min: escreva os requisitos com suas palavras e o que está fora do escopo.
2. 15 min: faça a conta. Arredonde e mostre as suposições.
3. 40 min: desenhe a versão mais simples que atende. Dê nome às setas.
4. 25 min: derrube cada caixa, uma por vez, e escreva o que o usuário vê.
5. 20 min: justifique 3 decisões, cada uma com a alternativa recusada.
6. 10 min: aplique a rubrica de `assessments/system-design/README.md`.

> [!DICA]
> Comece com uma API e um banco. Só acrescente outra caixa quando um número do enunciado obrigar.

> [!ATENCAO]
> A média esconde o pico. Quem dimensiona pela média cai às 9 da manhã.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f53/f53-desenhos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f53-desenhos
```

## Erros comuns

- Colocar cache, fila e microsserviços sem um número que peça.
- Setas sem nome: não dá para saber se é HTTP, SQL ou mensagem.
- Descrever só o caminho feliz.

## Teste-se

1. O que justifica uma caixa nova no desenho?
2. Por que calcular o pico, e não só a média?
3. O que uma boa justificativa tem além da escolha?

## Para registrar no seu resumo

- Requisito → conta → desenho → falha → justificativa.
- Uma peça que não coloquei e o motivo.
- A pergunta que ainda não sei responder.

## Gabarito

1. Um requisito ou um número que a versão mais simples não atende.
2. Porque o sistema precisa aguentar o momento mais cheio; a média pode ser muito menor.
3. A alternativa recusada e o custo do que foi escolhido.
