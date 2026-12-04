import type { Directory } from "./forge-directories";

export const screenMap = {
  hoje: ["/", "Hoje", "Próxima sessão, estudo, prática e inglês."],
  semana: ["/semana", "Plano da semana", "Sete frentes, metas, evidência e rotação de unidades."],
  competencias: ["/competencias", "Competências", "Frentes de estudo e módulos da formação."],
  projetos: ["/projetos", "Projetos", "Catálogo, marcos e critérios de entrega."],
  unidade: ["/unidade", "Unidades", "Material, exercícios, editor, testes e selo."],
  roteiro: ["/roteiro", "Roteiro", "Sessões por dia e ponto de retomada."],
  algoritmos: ["/algoritmos", "Algoritmos", "Calendário, enunciados e práticas locais em Java."],
  trilha: ["/trilha", "Trilha", "Fases, tópicos, unidades e XP."],
  progresso: ["/progresso", "Progresso", "Horas, dias estudados e sessões registradas."],
  dashboard: ["/dashboard", "Dashboard", "Unidade em foco e atalhos de estudo."],
  linux: ["/linux", "Prática Linux", "Exercícios guiados de terminal."],
  conteudo: ["/conteudo", "Pautas de vídeo", "Ideias para Instagram e YouTube por dia de estudo."],
  mapa: ["/mapa", "Mapa", "Todas as telas e seus caminhos."],
} as const satisfies Record<Directory["section"], readonly [string, string, string]>;

export const commandHelp = {
  help: ["help [comando ou caminho]", "Mostra as ações do diretório atual ou explica um comando.", "help /unidade/js-01"],
  map: ["map", "Abre o mapa de telas do ForgeOS.", "map"],
  edit: ["edit", "Abre o editor de uma missão de código ou prática Java local.", "cd /unidade/js-01/classifyValue"],
  test: ["test", "Roda os testes da missão aberta. Em SQL, roda a suíte da unidade.", "cd /unidade/js-01/classifyValue"],
  write: ["write", "Salva o exercício editado. Práticas Java locais mantêm o rascunho no navegador.", "edit"],
  check: ["check [id]", "Marca um exercício, uma etapa, uma meta, um tópico da trilha ou um marco. Consulte help no destino.", "check pratica"],
  uncheck: ["uncheck [id]", "Remove a marcação manual correspondente a check.", "uncheck pratica"],
  meta: ["meta <id>", "Alterna a marca de uma meta da semana ou de um marco de projeto.", "meta cloud"],
  dia: ["dia <número>", "Abre a sessão do roteiro no dia indicado.", "dia 16"],
  start: ["start", "Faz Hoje retomar a formação a partir do dia do roteiro aberto.", "cd /roteiro/16"],
  focus: ["focus", "Define a unidade aberta como foco no Dashboard.", "cd /unidade/js-01"],
  log: ["log <minutos> <resumo>", "Registra uma sessão na unidade aberta ou na unidade em foco.", "log 25 Testei as constraints"],
  reflect: ["reflect <1-5> <texto>", "Salva a reflexão e o nível de confiança da unidade.", "reflect 3 Expliquei o erro e confirmei a correção nos testes"],
  hint: ["hint <1-3>", "Revela o nível de dica indicado para a unidade.", "hint 1"],
  evidence: ["evidence <texto>", "Registra a evidência da semana aberta.", "evidence Demonstrei a regra no banco"],
  tabs: ["tabs", "Lista as abas e mostra o número de cada uma.", "tabs"],
  tab: ["tab <número>", "Seleciona uma das abas listadas por tabs.", "tab 2"],
  exit: ["exit [número]", "Fecha a aba atual ou a aba indicada.", "exit"],
  man: ["man <comando>", "Consulta a referência do comando no ForgeOS.", "man cd"],
} as const;

export function contextActions(
  { section, item, exercise }: Directory,
  { sql, localAlgorithm, trailTopic, projectMilestones }: { sql?: boolean; localAlgorithm?: boolean; trailTopic?: boolean; projectMilestones?: boolean } = {},
): readonly string[] {
  switch (section) {
    case "hoje": return ["check estudo | check pratica | check ingles", "check marca o dia inteiro", "cd /semana abre as metas"];
    case "roteiro": return item
      ? ["check estudo | check pratica | check ingles", "check marca a sessão", "start define o ponto de retomada"]
      : ["cd + Tab escolhe um dia", "cd 16 abre o Dia 16", "ls lista os dias"];
    case "semana": return ["check <id> | uncheck <id> marca a meta", "evidence <texto> registra evidência", "cd /semana/2 troca de semana"];
    case "competencias": return exercise ? ["Leia tópicos e evidência neste módulo", "Use o caminho /unidade indicado na tela"] :
      [item ? "cd + Tab escolhe um módulo" : "cd + Tab escolhe uma frente", "cd .. volta um nível"];
    case "projetos": return exercise
      ? ["check | uncheck atualiza o marco", "Abra o dia do roteiro indicado na tela"]
      : item ? ["cat README.md abre o material do projeto",
        ...(projectMilestones ? ["cd + Tab escolhe um marco", "check <marco> marca uma entrega"] : [])]
        : ["cd + Tab escolhe um projeto", "cd ticketatlas abre o TicketAtlas"];
    case "unidade": return exercise ? (sql
      ? ["cat enunciado lê a missão", "test roda a suíte SQL da unidade", "check | uncheck atualiza a missão"]
      : ["edit abre o exercício atual", "test executa os testes da missão", "write salva a tentativa", "check | uncheck atualiza a missão", "hint 1 abre a primeira dica"])
      : item ? ["cd + Tab escolhe uma missão", "cat README.md abre o material", "test roda a suíte da unidade", "focus define a unidade em foco", "reflect <1-5> <texto> salva a reflexão"]
        : ["cd + Tab escolhe uma unidade", "cd js-01 abre a primeira unidade JS"];
    case "algoritmos": return [
      ...(localAlgorithm ? ["edit abre a prática Java", "test executa os casos"] : ["Veja o enunciado e a referência na tela"]),
      "check | uncheck atualiza a sessão", "cd /algoritmos/1 abre a primeira prática",
    ];
    case "trilha": return exercise ? [trailTopic ? "check | uncheck atualiza o tópico" : "Abra o caminho /unidade indicado na tela"]
      : [item ? "cd + Tab escolhe uma unidade ou tópico" : "cd + Tab escolhe uma fase", "cd .. volta um nível"];
    case "progresso": return ["log <minutos> <resumo> registra estudo", "cd /trilha mostra as fases e o XP"];
    case "dashboard": return ["Abra a unidade em foco pelo caminho na tela", "cd /progresso abre o histórico", "cd ~ volta para Hoje"];
    case "linux": return item ? ["Siga os comandos do laboratório", "check | uncheck atualiza a prática"]
      : ["cd + Tab escolhe uma prática", "man cd consulta o comando"];
    case "conteudo": return item ? ["Leia as ideias de Reel e YouTube", "Abra o dia ou a unidade indicados na tela"]
      : ["cd + Tab escolhe uma pauta", "cd sha256 abre a pauta sobre SHA-256"];
    case "mapa": return ["Use cd seguido de um caminho do mapa", "help /semana consulta a ajuda de outra tela"];
  }
}
