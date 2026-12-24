// Animações das aulas: um bloco ```animacao com o id da cena. Cada passo diz o que acende e o que se move.
export type SceneNode = { id: string; x: number; y: number; w?: number; label: string; sub?: string; dot?: boolean };
export type SceneToken = { id: string; label: string; at: string };
export type SceneStep = { text: string; on?: string[]; bad?: string[]; move?: Record<string, string | null>; say?: Record<string, string> };
export type Scene = { title: string; nodes: SceneNode[]; edges: Array<[string, string]>; tokens: SceneToken[]; steps: SceneStep[] };

export const scenes: Record<string, Scene> = {
  "event-loop": {
    title: "Event loop: quem roda primeiro",
    nodes: [
      { id: "codigo", x: 120, y: 70, label: "Pilha", sub: "roda agora" },
      { id: "fora", x: 600, y: 70, label: "Fora do JavaScript", sub: "timer, rede, disco", w: 190 },
      { id: "micro", x: 250, y: 250, label: "Microtarefas", sub: "promises", w: 170 },
      { id: "macro", x: 520, y: 250, label: "Tarefas", sub: "setTimeout", w: 170 },
    ],
    edges: [["codigo", "fora"], ["fora", "macro"], ["micro", "codigo"], ["macro", "codigo"], ["codigo", "micro"]],
    tokens: [{ id: "a", label: "log A", at: "codigo" }, { id: "t", label: "timeout", at: "codigo" }, { id: "p", label: "then", at: "codigo" }],
    steps: [
      { text: "O arquivo começa. Tudo que está na pilha roda antes de qualquer fila.", on: ["codigo"] },
      { text: "setTimeout(fn, 0) entrega a contagem para fora e segue em frente.", on: ["codigo", "fora"], move: { t: "fora" } },
      { text: "Promise.resolve().then(fn) coloca a função na fila de microtarefas.", on: ["micro"], move: { p: "micro" } },
      { text: "O tempo acabou: o timeout vai para a fila de tarefas e espera a vez.", on: ["macro"], move: { t: "macro" } },
      { text: "O log A termina, e a pilha fica vazia. Só agora as filas andam.", on: ["codigo"], move: { a: null } },
      { text: "Primeiro, todas as microtarefas: o then roda.", on: ["micro", "codigo"], move: { p: "codigo" } },
      { text: "Depois, uma tarefa: o timeout. Ordem na tela: A, then, timeout.", on: ["macro", "codigo"], move: { p: null, t: "codigo" } },
    ],
  },
  "disputa-lugar": {
    title: "Duas pessoas, a cadeira B7",
    nodes: [
      { id: "ana", x: 100, y: 80, label: "Ana" },
      { id: "bia", x: 100, y: 260, label: "Bia" },
      { id: "api", x: 330, y: 170, label: "API", sub: "duas cópias" },
      { id: "banco", x: 600, y: 170, label: "Cadeira B7", sub: "livre", w: 170 },
    ],
    edges: [["ana", "api"], ["bia", "api"], ["api", "banco"]],
    tokens: [{ id: "a", label: "Ana quer", at: "ana" }, { id: "b", label: "Bia quer", at: "bia" }],
    steps: [
      { text: "Jeito errado. Ana e Bia clicam no mesmo segundo.", on: ["ana", "bia"] },
      { text: "As duas requisições leem a cadeira, e as duas veem “livre”.", on: ["api", "banco"], move: { a: "api", b: "api" } },
      { text: "As duas gravam. Dois ingressos para uma cadeira.", bad: ["banco"], move: { a: "banco", b: "banco" }, say: { banco: "vendida 2 vezes" } },
      { text: "Jeito certo. Voltamos ao clique, agora com a linha travada na transação.", on: ["ana", "bia"], move: { a: "ana", b: "bia" }, say: { banco: "livre" } },
      { text: "Ana chega primeiro e trava a linha. Bia espera na porta do banco.", on: ["banco"], move: { a: "banco", b: "api" }, say: { banco: "travada por Ana" } },
      { text: "Ana confere, segura a cadeira por 10 minutos e termina a transação.", on: ["ana", "banco"], move: { a: "ana" }, say: { banco: "de Ana até 20h10" } },
      { text: "Agora Bia lê o estado novo e recebe “lugar ocupado”.", on: ["bia"], move: { b: "bia" }, say: { bia: "escolhe outra" } },
    ],
  },
  rabbitmq: {
    title: "Um pedido confirmado avisa três serviços",
    nodes: [
      { id: "api", x: 90, y: 170, label: "API", sub: "Node" },
      { id: "troca", x: 280, y: 170, label: "Exchange", sub: "distribui" },
      { id: "f1", x: 470, y: 60, label: "Fila e-mail" },
      { id: "f2", x: 470, y: 170, label: "Fila vendas" },
      { id: "f3", x: 470, y: 280, label: "Fila IA" },
      { id: "py", x: 640, y: 280, label: "Python", sub: "indexa" },
      { id: "falhas", x: 640, y: 170, label: "Falhas", sub: "alguém olha" },
    ],
    edges: [["api", "troca"], ["troca", "f1"], ["troca", "f2"], ["troca", "f3"], ["f3", "py"], ["f3", "falhas"]],
    tokens: [{ id: "m1", label: "pedido", at: "api" }, { id: "m2", label: "pedido", at: "api" }, { id: "m3", label: "pedido", at: "api" }],
    steps: [
      { text: "O pedido foi confirmado. A API publica um aviso e não espera ninguém.", on: ["api"] },
      { text: "A exchange recebe o aviso uma vez.", on: ["troca"], move: { m1: "troca", m2: "troca", m3: "troca" } },
      { text: "Cada fila ligada ganha a sua cópia. Um serviço lento não atrasa os outros.", on: ["f1", "f2", "f3"], move: { m1: "f1", m2: "f2", m3: "f3" } },
      { text: "O Python pega a mensagem. Ela continua guardada até ele confirmar.", on: ["py"], move: { m1: null, m2: null, m3: "py" } },
      { text: "O processo caiu antes do ack? A mensagem volta para a fila. Nada se perde.", bad: ["py"], on: ["f3"], move: { m3: "f3" } },
      { text: "Na segunda vez dá certo. O ack apaga a mensagem.", on: ["py"], move: { m3: null }, say: { py: "ack" } },
      { text: "Mensagem quebrada nunca vai funcionar: ela vai para a fila de falhas.", on: ["falhas"] },
    ],
  },
  embeddings: {
    title: "Textos parecidos ficam perto",
    nodes: [
      { id: "n1", x: 150, y: 90, label: "meia-entrada", dot: true },
      { id: "n2", x: 215, y: 135, label: "desconto de estudante", dot: true },
      { id: "n3", x: 540, y: 80, label: "horário da porta", dot: true },
      { id: "n4", x: 590, y: 145, label: "a que horas abre", dot: true },
      { id: "n5", x: 360, y: 285, label: "onde estacionar", dot: true },
      { id: "q", x: 360, y: 175, label: "pergunta", w: 130 },
    ],
    edges: [],
    tokens: [{ id: "p", label: "sou aluno, pago menos?", at: "q" }],
    steps: [
      { text: "Cada trecho vira um ponto. Assuntos parecidos ficam perto, mesmo com outras palavras.", on: ["n1", "n2", "n3", "n4", "n5"] },
      { text: "A pergunta não tem a palavra “meia-entrada”.", on: ["q"] },
      { text: "Ela também vira um ponto e cai perto de quem fala de desconto.", on: ["n1", "n2"], move: { p: "n2" } },
      { text: "A busca exata mede a distância até todos os pontos. É certa e cresce com a base.", on: ["n1", "n2", "n3", "n4", "n5"] },
      { text: "O índice HNSW pula de vizinho em vizinho e olha só uma parte. É rápido e pode errar.", on: ["n5", "n2"] },
      { text: "Por isso se mede o recall: quantos dos vizinhos certos o índice encontrou.", on: ["n1", "n2"] },
    ],
  },
  "busca-hibrida": {
    title: "Busca híbrida: palavra e significado",
    nodes: [
      { id: "q", x: 85, y: 170, label: "Pergunta", sub: "regra do B7?" },
      { id: "txt", x: 270, y: 80, label: "Por palavra", sub: "acha “B7”", w: 140 },
      { id: "vet", x: 270, y: 260, label: "Por significado", sub: "acha “lugar”", w: 150 },
      { id: "fusao", x: 460, y: 170, label: "Fusão", sub: "junta posições" },
      { id: "rerank", x: 630, y: 80, label: "Rerank", sub: "lê e reordena" },
      { id: "resp", x: 630, y: 260, label: "Resposta", sub: "com fonte" },
    ],
    edges: [["q", "txt"], ["q", "vet"], ["txt", "fusao"], ["vet", "fusao"], ["fusao", "rerank"], ["rerank", "resp"]],
    tokens: [{ id: "a", label: "trecho 4", at: "q" }, { id: "b", label: "trecho 9", at: "q" }],
    steps: [
      { text: "A mesma pergunta vai para duas buscas, já com o filtro do evento e da permissão.", on: ["q"] },
      { text: "Por palavra, o código exato “B7” aparece. O significado sozinho poderia perdê-lo.", on: ["txt"], move: { a: "txt" } },
      { text: "Por significado, “lugar com vista ruim” aparece, mesmo sem a palavra.", on: ["vet"], move: { b: "vet" } },
      { text: "A fusão soma as posições nas duas listas. As notas não se comparam; as posições, sim.", on: ["fusao"], move: { a: "fusao", b: "fusao" } },
      { text: "O rerank lê pergunta e trecho juntos. É mais caro, então só vê os melhores.", on: ["rerank"], move: { a: "rerank", b: "rerank" } },
      { text: "A resposta usa o melhor trecho e mostra a fonte. Sem trecho bom, diz que não encontrou.", on: ["resp"], move: { a: "resp", b: null } },
    ],
  },
  "agente-grafo": {
    title: "O agente para antes de agir",
    nodes: [
      { id: "ent", x: 90, y: 90, label: "Entender" },
      { id: "proc", x: 280, y: 90, label: "Procurar", sub: "tools de leitura" },
      { id: "sug", x: 480, y: 90, label: "Sugerir", sub: "2 lugares" },
      { id: "conf", x: 610, y: 240, label: "Confirmar", sub: "pessoa decide" },
      { id: "seg", x: 380, y: 270, label: "Segurar", sub: "chama a API" },
      { id: "est", x: 130, y: 270, label: "Estado salvo", sub: "PostgreSQL", w: 150 },
    ],
    edges: [["ent", "proc"], ["proc", "sug"], ["sug", "conf"], ["conf", "seg"], ["conf", "proc"], ["seg", "est"]],
    tokens: [{ id: "c", label: "conversa", at: "ent" }],
    steps: [
      { text: "“Quero dois lugares juntos no sábado.” O agente entende o pedido.", on: ["ent"] },
      { text: "Ele chama tools de leitura, com a permissão da pessoa.", on: ["proc"], move: { c: "proc" } },
      { text: "E sugere C4 e C5. Até aqui, nenhuma cadeira foi segurada.", on: ["sug"], move: { c: "sug" } },
      { text: "O grafo para e salva o estado. O servidor pode até reiniciar.", on: ["conf", "est"], move: { c: "conf" } },
      { text: "“Pode segurar!” escrito na conversa não vale. Só o botão, com o pedido que apareceu na tela.", bad: ["seg"], on: ["conf"] },
      { text: "A pessoa clicou. Agora a API segura os lugares, com a mesma regra de todo mundo.", on: ["seg"], move: { c: "seg" } },
    ],
  },
};

/** Situação da cena depois de aplicar os passos de 0 até `index`. */
export function sceneAt(scene: Scene, index: number) {
  const at: Record<string, string | null> = Object.fromEntries(scene.tokens.map((token) => [token.id, token.at]));
  const say: Record<string, string> = {};
  for (const step of scene.steps.slice(0, index + 1)) {
    Object.assign(at, step.move);
    Object.assign(say, step.say);
  }
  const step = scene.steps[index];
  return { at, say, on: new Set(step.on), bad: new Set(step.bad), text: step.text };
}

/** Passos ou setas que citam um nó que não existe. */
export function sceneProblems(scene: Scene) {
  const nodes = new Set(scene.nodes.map((node) => node.id));
  const tokens = new Set(scene.tokens.map((token) => token.id));
  const used = [...scene.edges.flat(), ...scene.tokens.map((token) => token.at),
    ...scene.steps.flatMap((step) => [...(step.on ?? []), ...(step.bad ?? []), ...Object.keys(step.say ?? {}), ...Object.values(step.move ?? {}).filter((id) => id !== null)])];
  return [...used.filter((id) => !nodes.has(id)), ...scene.steps.flatMap((step) => Object.keys(step.move ?? {})).filter((id) => !tokens.has(id))];
}
