import plan from "../../../../docs/curriculum/formation-plan.json";
import { studyDomains, type StudyDomainId } from "./study-domains";
import { dsaTopic, foundationalTopics, weeklyCompletion, weeklyReference } from "./weekly-reference";

type GoalSet = Record<StudyDomainId, string>;

const foundationGoals = {
  dsa: "Faça duas tentativas curtas em Python, no terminal de algoritmos. Em uma delas, refaça um caso limite e explique o custo do algoritmo.",
  "system-design": "Desenhe entrada, processamento e saída. Marque onde uma falha é detectada e quem recebe a resposta.",
  backend: "Avance o checkpoint da trilha e registre o resultado previsto e o observado em um caso válido e um inválido.",
  cloud: "Documente como reproduzir a prática localmente. Confira processo, porta ou código de saída e registre o comando de diagnóstico.",
  ai: "Use dados sintéticos e peça a um LLM casos de teste para a prática. Verifique um resultado manualmente e salve a correção necessária.",
  projects: "Guarde a menor entrega executável com o comando de reprodução e um resultado observado.",
  interviews: "Faça uma explicação em voz alta sobre o que você fez, um erro e como o investigou. Responda a uma pergunta sem consulta.",
} satisfies GoalSet;

const deliveryGoals = {
  dsa: "Faça duas práticas em Python, no terminal de algoritmos, e relacione uma estrutura de dados com a entrega. Compare o tempo e o espaço de duas abordagens.",
  "system-design": "Desenhe a mudança em um diagrama de sequência. Identifique a fronteira, uma falha e o trade-off de uma alternativa.",
  backend: "Demonstre a mudança da semana com um teste do caminho feliz e um caso de erro ou consistência.",
  cloud: "Reproduza o serviço em ambiente limpo. Registre uma configuração necessária e um sinal que indique se o serviço está saudável.",
  ai: "Compare duas respostas de um LLM sobre o mesmo caso sintético. Registre qual afirmação você verificou com a aplicação ou a documentação.",
  projects: "Faça uma demonstração curta da funcionalidade da semana e anexe o teste ou comando que a reproduz.",
  interviews: "Defenda a decisão principal em voz alta, descreva uma alternativa e responda a uma pergunta de aprofundamento.",
} satisfies GoalSet;

const productionGoals = {
  dsa: "Resolva dois problemas em Python, no terminal de algoritmos, um deles cronometrado. Refaça a parte que falhou e explique complexidade e fronteiras.",
  "system-design": "Compare duas decisões aplicáveis à entrega. Registre requisito, capacidade ou falha relevante e o trade-off escolhido.",
  backend: "Prove um comportamento da entrega com um teste reproduzível e registre como ela falha ou se recupera.",
  cloud: "Escolha um sinal operacional da entrega. Anote como monitorá-lo e qual ação de rollback ou recuperação faria sentido.",
  ai: "Reexecute um conjunto pequeno de casos sintéticos de IA. Registre uma regressão ou compare qualidade, custo e latência.",
  projects: "Atualize a demo ou o README com um artefato da entrega, como um ADR, trace, teste de carga ou ensaio de recuperação.",
  interviews: "Simule cinco minutos de defesa da entrega, com uma pergunta de System Design e uma história STAR.",
} satisfies GoalSet;

const firstWeeks = [
  { start: 1, end: 7, title: "Passe de JavaScript para TypeScript" },
  { start: 8, end: 14, title: "Comece o TicketAtlas com um teste" },
  { start: 15, end: 19, title: "Modele um chamado do TicketAtlas" },
  { start: 20, end: 23, title: "Defina o contrato de abertura de chamado" },
  { start: 24, end: 30, title: "Investigue uma requisição HTTP" },
  { start: 31, end: 36, title: "Demonstre uma rota HTTP nativa" },
];

const highlights: Partial<Record<number, Partial<GoalSet>>> = {
  1: {
    dsa: "Prática opcional: compare a filtragem de uma lista vazia com a de uma lista mista.",
    "system-design": "Descreva a entrada e a saída de uma função que processa uma lista.",
    backend: "Revise uma função de JS e pratique sum e sumNumberArray no ts-01.",
    cloud: "Rode o teste da sua função localmente e leia uma falha.",
    ai: "Apresente à IA sua hipótese, tentativa e erro. Peça uma pista e volte ao teste.",
    projects: "Use um exemplo de lista de chamados para prever e testar o resultado de uma função.",
    interviews: "Explique o tipo da entrada e da saída de uma função que escreveu.",
  },
  8: {
    "system-design": "Desenhe o caminho da entrada até o erro encontrado no debugger. Marque a fronteira da correção.",
    backend: "Abra o ts-09. Valide uma entrada, reproduza o bug de filtragem e escreva um teste para conferir a correção.",
    cloud: "Reproduza o bug com um comando local e documente a configuração necessária em outro checkout.",
    projects: "Prepare um PR curto com problema, mudança, teste e uma variação feita por você.",
  },
  15: {
    dsa: "Python · duas práticas de arrays e contagem. Teste uma entrada vazia.",
    "system-design": "Desenhe formulário → API → PostgreSQL. Defina onde cada regra é validada.",
    backend: "Feche uma unidade por vez e aplique a regra no TicketAtlas.",
    cloud: "PostgreSQL no Compose. Confirme a porta e leia os logs.",
    ai: "Gere chamados sintéticos com um LLM e verifique no banco qual é rejeitado.",
    projects: "Modele o chamado no TicketAtlas. Demonstre uma inclusão aceita e outra rejeitada.",
    interviews: "Explique por que uma mesma regra pode aparecer na API e no banco.",
  },
  20: {
    backend: "Pratique erros e async/await. Junte chamado e responsável em SQL e modele um resultado de erro em TS.",
    "system-design": "Esboce o contrato de criação de chamado com sucesso, erro de validação e falha do banco.",
    ai: "Peça casos de teste para o contrato e confira manualmente um payload válido e outro inválido.",
    projects: "Guarde o contrato de abertura e a consulta que associa o chamado ao responsável.",
  },
  24: {
    backend: "Inspecione método, status, headers e JSON. Compare 404, timeout e conexão recusada no cliente.",
    "system-design": "Rastreie uma URL até a resposta. Indique onde entram DNS, TLS, porta e proxy.",
    cloud: "Registre como localizar a porta do processo local e diagnosticar uma conexão recusada.",
    ai: "Escreva exemplos sintéticos de erro de rede e erro HTTP e confira as classificações sugeridas por um LLM.",
    projects: "Demonstre a mesma requisição bem-sucedida e uma falha com saída registrada.",
  },
  31: {
    backend: "Implemente rota, validação e CRUD didático em HTTP nativo. Teste um payload malformado.",
    "system-design": "Desenhe método, rota, handler e regra de domínio. Explique o que vai para fora do handler.",
    cloud: "Suba o servidor local, confirme a porta e use o health check para verificar se está acessível.",
    projects: "Demonstre uma rota válida e outra rejeitada para preparar a migração do TicketAtlas para Express.",
  },
};

const minutes: Record<StudyDomainId, number> = {
  dsa: 50, "system-design": 80, backend: 420, cloud: 80, ai: 50, projects: 180, interviews: 40,
};

const projectPrepTasks: Record<string, string> = {
  "dsa-01": "Pratique Big O, arrays e contagem por frequência.",
  "js-09": "Revise filtro e transformação de chamados.",
  "js-12": "Conclua o tratamento de erros com uma entrada inválida.",
  "ts-01": "Use inferência e anotações nos dados do chamado.",
  "sql-01": "Teste uma constraint com uma entrada aceita e outra rejeitada.",
  "sql-02": "Filtre e ordene chamados.",
};

const schedules = [...firstWeeks];
for (let start = 37; start <= plan.days.length; start += 7) {
  const end = Math.min(start + 6, plan.days.length);
  schedules.push({ start, end, title: plan.days[start - 1].block });
}

export const studyWeeks = schedules.map((schedule, index) => {
  const number = index + 1;
  const sessions = plan.days.slice(schedule.start - 1, schedule.end);
  const stage = schedule.start < 37 ? foundationGoals : schedule.start < 184 ? deliveryGoals : productionGoals;
  const curated = highlights[schedule.start];
  const reference = [...weeklyReference].reverse().find((entry) => entry.from <= schedule.start)!;
  const completion = weeklyCompletion[number] ?? [];
  const unitTargets = completion.map((id) => ({
    id,
    front: id.startsWith("dsa-") ? "dsa" : "backend",
    task: id === "ts-01" && number === 1 ? "Pratique sum e sumNumberArray." :
      id === "ts-09" ? "Comece pela validação e reproduza o bug do filtro." :
      number === 3 ? projectPrepTasks[id] : "",
  } as const));
  const goals = studyDomains.map((domain) => {
    const modules = new Set<string>(domain.modules.filter((id) => id !== "m57"));
    const related = sessions.filter((day) => day.moduleIds.some((id) => modules.has(id)));
    const module = related.flatMap((day) => day.moduleIds).find((id) => modules.has(id));
    const themes = [...new Set(related.flatMap((day) => day.topics))].slice(0, 3);
    const assigned = unitTargets.some((unit) => unit.front === domain.id);
    const topic = foundationalTopics[number]?.[domain.id] ?? (
      domain.id === "dsa" ? (number < 40 ? dsaTopic(number) : reference.fronts.dsa)
        : themes.join(", ") || reference.fronts[domain.id]
    );
    // DSA and interview practice recur even when the roadmap has a related topic.
    const useRoadmapPractice = schedule.start >= 37 && domain.id !== "dsa" && domain.id !== "interviews";
    return {
      id: domain.id,
      title: domain.title,
      icon: domain.icon,
      minutes: minutes[domain.id],
      topic,
      module,
      goal: curated?.[domain.id] ??
        (assigned && domain.id === "backend" ? "Conclua as unidades listadas e passe os testes." : undefined) ??
        (useRoadmapPractice ? related[0]?.practice : undefined) ?? stage[domain.id],
      day: related[0]?.number,
    };
  });
  return {
    ...schedule,
    number,
    id: sessions[0].id,
    phaseTitle: reference.title,
    sessions,
    goals,
    unitTargets,
  };
});

export function formatStudyTime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (!hours) return `${remainder} min`;
  return remainder ? `${hours} h ${remainder} min` : `${hours} h`;
}
