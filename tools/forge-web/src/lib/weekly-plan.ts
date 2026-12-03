import plan from "../../../../docs/curriculum/formation-plan.json";
import { studyDomains, type StudyDomainId } from "./study-domains";

type GoalSet = Record<StudyDomainId, string>;

const foundationGoals = {
  dsa: "Faça duas tentativas curtas em Java. Em uma delas, refaça um caso limite e explique o custo do algoritmo.",
  "system-design": "Desenhe entrada, processamento e saída. Marque onde uma falha é detectada e quem recebe a resposta.",
  backend: "Execute uma sessão do roteiro e registre o resultado previsto e o observado em um caso válido e um inválido.",
  cloud: "Documente como reproduzir a prática localmente. Confira processo, porta ou código de saída e registre o comando de diagnóstico.",
  ai: "Use dados sintéticos e peça a um LLM casos de teste para a prática. Verifique um resultado manualmente e salve a correção necessária.",
  projects: "Guarde a menor entrega executável com o comando de reprodução e um resultado observado.",
  interviews: "Faça uma explicação em voz alta sobre o que você fez, um erro e como o investigou. Responda a uma pergunta sem consulta.",
} satisfies GoalSet;

const deliveryGoals = {
  dsa: "Faça duas práticas em Java e relacione uma estrutura de dados com a entrega. Compare o tempo e o espaço de duas abordagens.",
  "system-design": "Desenhe a mudança em um diagrama de sequência. Identifique a fronteira, uma falha e o trade-off de uma alternativa.",
  backend: "Demonstre a mudança da semana com um teste do caminho feliz e um caso de erro ou consistência.",
  cloud: "Reproduza o serviço em ambiente limpo. Registre uma configuração necessária e um sinal que indique se o serviço está saudável.",
  ai: "Compare duas respostas de um LLM sobre o mesmo caso sintético. Registre qual afirmação você verificou com a aplicação ou a documentação.",
  projects: "Faça uma demonstração curta da funcionalidade da semana e anexe o teste ou comando que a reproduz.",
  interviews: "Defenda a decisão principal em voz alta, descreva uma alternativa e responda a uma pergunta de aprofundamento.",
} satisfies GoalSet;

const productionGoals = {
  dsa: "Resolva dois problemas em Java, um deles cronometrado. Refaça a parte que falhou e explique complexidade e fronteiras.",
  "system-design": "Compare duas decisões aplicáveis à entrega. Registre requisito, capacidade ou falha relevante e o trade-off escolhido.",
  backend: "Prove um comportamento da entrega com um teste reproduzível e registre como ela falha ou se recupera.",
  cloud: "Escolha um sinal operacional da entrega. Anote como monitorá-lo e qual ação de rollback ou recuperação faria sentido.",
  ai: "Reexecute um conjunto pequeno de casos sintéticos de IA. Registre uma regressão ou compare qualidade, custo e latência.",
  projects: "Atualize a demo ou o README com um artefato da entrega, como um ADR, trace, teste de carga ou ensaio de recuperação.",
  interviews: "Simule cinco minutos de defesa da entrega, com uma pergunta de System Design e uma história STAR.",
} satisfies GoalSet;

const firstWeeks = [
  { start: 1, end: 7, title: "Investigue um log no Linux" },
  { start: 8, end: 14, title: "Corrija um bug e explique o diff" },
  { start: 15, end: 19, title: "Modele um chamado do TicketAtlas" },
  { start: 20, end: 23, title: "Defina o contrato de abertura de chamado" },
  { start: 24, end: 30, title: "Investigue uma requisição HTTP" },
  { start: 31, end: 36, title: "Demonstre uma rota HTTP nativa" },
];

const highlights: Partial<Record<number, Partial<GoalSet>>> = {
  1: {
    backend: "Execute um script com configuração presente e ausente. Registre a diferença entre saída normal e erro.",
    cloud: "Pratique caminhos, permissões e pipes no WSL. Reproduza o filtro de erros em outro log.",
    projects: "Entregue um comando reproduzível para filtrar um log sintético e um exemplo do resultado.",
  },
  8: {
    "system-design": "Desenhe o caminho da entrada até o erro encontrado no debugger. Marque a fronteira da correção.",
    backend: "Reproduza um bug, inspecione a variável no debugger e escreva um teste para conferir a correção.",
    cloud: "Reproduza o bug com um comando local e documente a configuração necessária em outro checkout.",
    projects: "Prepare um PR curto com problema, mudança, teste e uma variação feita por você.",
  },
  15: {
    dsa: "Faça duas práticas em Java com contagem ou arrays. Teste uma entrada vazia e explique sua escolha.",
    "system-design": "Desenhe formulário, API e PostgreSQL. Decida onde validar o título e onde garantir a referência ao responsável.",
    backend: "Revise duas unidades de JS, pratique inferência em uma de TS e use duas de SQL para modelar, filtrar e ordenar chamados.",
    cloud: "Suba o PostgreSQL local com Compose. Confira porta e logs e registre como repetir a execução.",
    ai: "Peça a um LLM três chamados sintéticos, incluindo um inválido. Confirme com a constraint se o banco rejeita o caso previsto.",
    projects: "Mostre o modelo do TicketAtlas e guarde uma inclusão aceita e outra rejeitada pelo PostgreSQL.",
    interviews: "Explique em dois minutos por que a regra existe no banco. Mostre a falha e compare com a validação na API.",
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

const projectPrepUnits = [
  { id: "js-09", task: "Revise filtro e transformação de chamados." },
  { id: "js-12", task: "Leia o erro e pratique uma entrada inválida." },
  { id: "ts-01", task: "Use inferência e anotações nos dados do chamado." },
  { id: "sql-01", task: "Teste uma regra com uma entrada aceita e outra rejeitada." },
  { id: "sql-02", task: "Filtre e ordene chamados." },
];

const schedules = [...firstWeeks];
for (let start = 37; start <= plan.days.length; start += 7) {
  const end = Math.min(start + 6, plan.days.length);
  schedules.push({ start, end, title: plan.days[start - 1].block });
}

export const studyWeeks = schedules.map((schedule, index) => {
  const sessions = plan.days.slice(schedule.start - 1, schedule.end);
  const stage = schedule.start < 37 ? foundationGoals : schedule.start < 184 ? deliveryGoals : productionGoals;
  const curated = highlights[schedule.start];
  const goals = studyDomains.map((domain) => {
    const modules = new Set<string>(domain.modules);
    const related = sessions.find((day) => day.moduleIds.some((id) => modules.has(id)));
    // Keep DSA and English practice recurring even when the roadmap has a related topic.
    const useRoadmapPractice = schedule.start >= 37 && domain.id !== "dsa" && domain.id !== "interviews";
    return {
      id: domain.id,
      title: domain.title,
      icon: domain.icon,
      minutes: minutes[domain.id],
      goal: curated?.[domain.id] ?? (useRoadmapPractice ? related?.practice : undefined) ?? stage[domain.id],
      day: related?.number,
    };
  });
  const unitIds = new Set(sessions.flatMap((day) => [
    ...day.unitIds,
    ...(`${day.focus} ${day.practice}`.match(/\b(?:js|ts|node|sql|java|dsa)-\d{2}\b/g) ?? []),
  ]));
  return {
    ...schedule,
    number: index + 1,
    id: sessions[0].id,
    sessions,
    goals,
    unitTargets: schedule.start === 15 ? projectPrepUnits : [...unitIds].map((id) => ({ id, task: "" })),
  };
});

export function formatStudyTime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (!hours) return `${remainder} min`;
  return remainder ? `${hours} h ${remainder} min` : `${hours} h`;
}
