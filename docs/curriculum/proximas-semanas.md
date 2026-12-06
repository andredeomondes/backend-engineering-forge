# Próximas semanas (planejamento rolante)

Trilha AI Engineer ([ADR 0007](../adr/0007-ai-engineer-ts-python.md)),
10 h/semana em sessões de 2 h. DSA (2 exercícios/dia, em Python, no terminal
de algoritmos do painel) e inglês (20 min/dia) correm à parte. Este arquivo
cobre 2–4 semanas à frente; a revisão de domingo (30 min) o atualiza.

Regra de corte quando a semana estoura: Reels de notícia → Reels de skill →
LinkedIn extra → nunca a entrega da semana nem o DSA.

## Semana 1 · 07/12–13/12 · Arrumar a casa (`lv1`)

- **Meta:** Forge todo verde e fluxo de Git profissional.
- **Unidades:** consertar a suíte do `sql-01` (concluída no painel, última
  execução falhou); Git com branch, commit pequeno e PR num repositório real.
- **Entrega:** `npm run test:system` verde; um PR aberto e mergeado por você.
- **DSA:** hash map/set (contagem, existência, agrupamento).
- **Conteúdo:** carrossel "branch, commit e PR: o mínimo que todo time espera".

## Semana 2 · 14/12–20/12 · Checkpoint Interface (`lv1`)

- **Meta:** HTML/CSS/DOM mínimo, eventos e `fetch`.
- **Unidades:** dias 43–56 da [ponte do navegador](browser-foundations.md)
  (HTML semântico → DOM → eventos → formulário → `fetch` → transferência
  para React), só o necessário para a entrega.
- **Entrega:** página de chat estática que envia a pergunta a uma API pública
  e mostra a resposta, com estado de carregamento e de erro.
- **DSA:** dois ponteiros.
- **Conteúdo:** carrossel "o que acontece entre o clique e a resposta do `fetch`".

## Semana 3 · 21/12–27/12 · JS restante + SQL (`lv1`)

- **Meta:** fechar o JS que o produto usa e começar SQL de verdade.
- **Unidades:** `js-12` (erros), `js-13` (classes e protótipos),
  `js-18`–`js-20` (callbacks, promises, async/await); `sql-02` (filtros e
  ordenação).
- **Entrega:** unidades verdes no painel.
- **DSA:** janela deslizante.
- **Conteúdo:** carrossel "async/await não deixa o código paralelo".
- **Preparar até 28/12:** materializar a unidade do checkpoint CLI (brief abaixo).

## Semana 4 · 28/12–03/01 · JS assíncrono + SQL (`lv1`)

- **Meta:** dominar o assíncrono que todo backend e todo agente usam.
- **Unidades:** `js-21`–`js-23` (combinadores, erros assíncronos, event loop);
  `sql-03` em diante (JOIN, agregação, CTE).
- **Entrega:** unidades verdes; uma consulta com JOIN + agregação sobre
  chamados explicada em 5 linhas.
- **DSA:** pilha/fila.
- **Conteúdo:** carrossel "event loop em uma imagem" (série JS por baixo dos panos).

## Brief · unidade nova do checkpoint CLI (semana 5)

Materializar até **28/12**, seguindo o formato das unidades existentes
(6–8 missões, a última aplicada no projeto, testes que falham de propósito).

- **Objetivo:** CLI em TypeScript que recebe o texto de um chamado e devolve
  resumo, categoria e prioridade em **JSON validado**.
- **Conteúdos:** tipos e generics no ponto em que aparecem; Zod para validar a
  saída do modelo; Node (`process.env`, `fs`); Claude API com **saída
  estruturada**, **streaming** e **retry** com backoff para erros temporários.
- **Missões sugeridas:** 1) contrato do resultado em Zod; 2) ler o chamado de
  arquivo/stdin; 3) chamar o provedor e validar; 4) resposta inválida →
  nova tentativa com a mensagem de erro; 5) retry com backoff e limite;
  6) streaming para o terminal; 7) custo e tokens por chamada no log;
  8) aplicar no TicketAtlas (resumo de chamado).
- **Testes:** provedor **simulado** injetado (interface `LlmProvider`);
  nenhum teste depende de rede ou de chave. A chave real só no uso manual,
  lida de `ANTHROPIC_API_KEY`.
- **Evidência:** três chamados reais resumidos, um com resposta inválida
  tratada pelo retry.
