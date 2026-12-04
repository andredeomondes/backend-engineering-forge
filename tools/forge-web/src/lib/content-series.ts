import formation from "../../../../docs/curriculum/formation-plan.json" with { type: "json" };
import { contentIdeas } from "./content-ideas";
import { studyDomains } from "./study-domains";

type Episode = {
  id: string;
  day: number;
  unit?: string;
  title: string;
  demo: string;
  comparison: string;
};

export const contentSeries = [
  { id: "javascript", title: "JavaScript", episodes: [
    { id: "filter-find", day: 15, unit: "js-09", title: "filter e find resolvem perguntas diferentes", demo: "Use a mesma lista de pedidos para buscar todos os pagos e para localizar só o primeiro.", comparison: "Um resultado é uma lista. O outro é um item ou undefined." },
  ] },
  { id: "typescript", title: "TypeScript", episodes: [
    { id: "inferencia", day: 17, unit: "ts-01", title: "Quando deixar o TypeScript inferir o tipo?", demo: "Use um chamado do TicketAtlas para comparar uma variável inferida com um parâmetro anotado.", comparison: "Mostre o erro ao trocar um número por texto no ponto em que o contrato exige um número." },
    { id: "unions", day: 19, unit: "ts-02", title: "Como impedir um status impossível no TypeScript?", demo: "Modele os estados de um chamado com uma união de literais.", comparison: "Compare string livre com a união e mostre o erro ao usar um status inventado." },
    { id: "generics", day: 59, unit: "ts-04", title: "O que um generic preserva que any perde?", demo: "Use a mesma função com listas de chamados e de usuários.", comparison: "Mostre o tipo do retorno com any e com um parâmetro genérico." },
  ] },
  { id: "sql", title: "SQL · Modelagem e consultas", episodes: [
    { id: "chaves-constraints", day: 16, unit: "sql-01", title: "Qual regra uma PK, uma FK e uma constraint protegem?", demo: "Modele chamados e responsáveis no TicketAtlas. Insira um chamado válido e mostre o erro ao apontar para um responsável inexistente.", comparison: "Explique o que identifica uma linha, o que garante a referência e o que valida uma regra do dado." },
    { id: "filtros-ordenacao", day: 18, unit: "sql-02", title: "Por que uma lista de chamados precisa de ORDER BY?", demo: "Filtre chamados abertos e ordene por criação, usando o ID como critério de desempate.", comparison: "Compare o conjunto filtrado com a ordem de exibição e mostre dois chamados com a mesma data." },
    { id: "joins", day: 22, unit: "sql-03", title: "Em que ponto um LEFT JOIN começa a se comportar como INNER JOIN?", demo: "Liste chamados com e sem responsável e mova um filtro sobre o responsável de ON para WHERE.", comparison: "Conte as linhas que permanecem e destaque o que acontece com NULL." },
    { id: "agregacoes", day: 22, unit: "sql-03", title: "Quando usar WHERE e quando usar HAVING?", demo: "Conte chamados por equipe depois de filtrar os chamados ativos e mostre só equipes acima de um limite.", comparison: "Separe filtros aplicados às linhas dos aplicados ao resultado de cada grupo." },
    { id: "cte-e-view", day: 22, unit: "sql-03", title: "CTE ou view para guardar uma consulta?", demo: "Divida um relatório em etapas com uma CTE e exponha uma consulta reutilizável em uma view.", comparison: "Mostre a diferença entre dar nome a uma etapa da consulta e criar um objeto do esquema." },
    { id: "paginacao", day: 143, unit: "sql-07", title: "O que uma nova linha faz com a segunda página?", demo: "Leia a primeira página de chamados, acrescente um chamado e consulte a segunda página.", comparison: "Compare OFFSET com paginação por cursor usando a mesma ordenação e um critério único de desempate." },
  ] },
  { id: "postgresql", title: "PostgreSQL · Banco em produção", episodes: [
    { id: "migrations", day: 40, unit: "sql-07", title: "Como mudar o schema sem depender do banco da sua máquina?", demo: "Aplique a migration de chamados em um banco local vazio e confira o resultado.", comparison: "Mostre a diferença entre uma alteração manual e um conjunto de migrations executado na mesma ordem." },
    { id: "transacoes", day: 92, unit: "sql-04", title: "O que o ROLLBACK desfaz numa transferência?", demo: "Em um banco local, atualize duas contas em uma transação e provoque uma falha antes do commit.", comparison: "Verifique os saldos finais e compare com uma execução em que as duas alterações são confirmadas." },
    { id: "locks-deadlocks", day: 109, unit: "sql-05", title: "Quando uma espera por lock vira deadlock?", demo: "Use duas sessões locais e compare operações que bloqueiam linhas na mesma ordem e em ordem oposta.", comparison: "Desenhe a espera em um sentido e o ciclo em que cada sessão espera pela outra." },
    { id: "indices-explain", day: 135, unit: "sql-06", title: "Como saber se um índice ajudou de verdade?", demo: "Use dados sintéticos e compare o plano da mesma consulta com EXPLAIN ANALYZE antes e depois do índice.", comparison: "Compare o tipo de scan, as linhas e o tempo, mantendo a mesma consulta e os mesmos dados." },
    { id: "n-mais-um", day: 145, unit: "sql-08", title: "Uma listagem, N+1 consultas", demo: "Liste chamados com seus responsáveis e conte no log quantos comandos chegam ao banco.", comparison: "Compare um carregamento por item com a consulta em lote e mostre o que muda na paginação." },
    { id: "parametros", day: 145, unit: "sql-08", title: "Por que o nome de um cliente deve entrar como parâmetro?", demo: "Use um nome com apóstrofo para ilustrar uma consulta parametrizada em um banco local.", comparison: "Mostre como o código SQL e o valor ficam separados e o que a aplicação recebe de volta." },
  ] },
  { id: "java", title: "Java", optional: true, episodes: [
    { id: "jdk-jvm", day: 68, unit: "java-01", title: "O que acontece entre escrever Java e executar o programa?", demo: "Compile uma classe curta e rode o bytecode gerado.", comparison: "Separe o erro de compilação de uma exceção durante a execução." },
    { id: "classes-e-invariantes", day: 73, unit: "java-02", title: "Como uma classe Java protege uma regra do negócio?", demo: "Mostre uma regra simples de estado ou valor usando um objeto do LedgerFlow.", comparison: "Compare uma atribuição livre com uma mudança que valida o estado." },
    { id: "colecoes", day: 78, unit: "java-03", title: "List ou Map? Comece pela pergunta que o código precisa responder", demo: "Compare percorrer lançamentos com localizar uma conta pelo identificador.", comparison: "Mostre a diferença entre preservar a sequência e consultar por chave." },
  ] },
  { id: "spring", title: "Spring", optional: true, episodes: [
    { id: "injecao-de-dependencias", day: 106, title: "O que a injeção de dependências muda no teste?", demo: "Rastreie uma operação do LedgerFlow do controller ao serviço e injete uma dependência de teste.", comparison: "Compare construir a dependência dentro da classe com recebê-la por construtor." },
    { id: "transacao", day: 108, title: "O que precisa acontecer junto numa transferência?", demo: "Demonstre a transferência do LedgerFlow e provoque uma falha entre as operações.", comparison: "Compare a execução bem-sucedida com o rollback e mostre o estado final de ambos os lados." },
  ] },
  { id: "arquitetura", title: "Fundamentos de Arquitetura de Software", episodes: [
    { id: "fronteiras", day: 33, title: "O que fica na rota e o que fica na regra de negócio?", demo: "Separe método, caminho e tratamento HTTP da regra de criação do chamado.", comparison: "Mostre como testar o comportamento com e sem subir o servidor." },
    { id: "di-e-fronteiras", day: 225, title: "Como uma fronteira deixa o código mais fácil de testar?", demo: "Desenhe a direção das dependências do serviço e dos adaptadores em um caso do TicketAtlas.", comparison: "Compare trocar o adaptador com alterar a regra do domínio." },
    { id: "adr", day: 313, title: "Vale separar esse módulo agora?", demo: "Registre as opções e os critérios da decisão em um ADR curto.", comparison: "Compare manter o monólito modular com extrair o serviço, incluindo o custo operacional." },
  ] },
  { id: "ia", title: "Fundamentos de IA e Engenharia de IA", episodes: [
    { id: "tokens-inferencia", day: 419, title: "Por que a mesma pergunta pode gerar respostas diferentes?", demo: "Compare tokens de entrada e saída, contexto e temperatura na mesma tarefa de resumo.", comparison: "Desenhe texto → tokens → atenção ao contexto → escolha do próximo token → repetição." },
    { id: "langchain", day: 420, title: "O que o LangChain simplifica depois da primeira chamada ao modelo?", demo: "Depois da API direta, replique o resumo com LangChain e a mesma validação de saída.", comparison: "Mostre o que mudou na composição e quais falhas o backend ainda precisa tratar." },
    { id: "embeddings", day: 426, title: "Como buscar pelo sentido quando as palavras mudam?", demo: "Use duas perguntas sobre o mesmo chamado para comparar busca textual e vetorial.", comparison: "Mostre um caso em que a busca textual ganha e outro em que o embedding ajuda." },
    { id: "evals", day: 433, title: "Como medir se uma mudança de prompt realmente melhorou?", demo: "Monte um conjunto pequeno com casos corretos, ambíguos e sem evidência.", comparison: "Compare duas versões do prompt com os mesmos casos." },
    { id: "tool-calling-mcp", day: 443, title: "Quem decide chamar uma ferramenta e quem autoriza a ação?", demo: "Use uma consulta local do TicketAtlas como exemplo de ferramenta somente de leitura.", comparison: "Mostre argumentos sugeridos pelo modelo, validação no servidor e permissão de execução." },
    { id: "langgraph", day: 447, title: "Como retomar um agente sem começar a triagem do zero?", demo: "Faça um grafo de triagem com estado, etapa de validação e parada para aprovação. Demonstre salvar e retomar o estado.", comparison: "Compare retomar de um checkpoint com reiniciar o fluxo e repetir ações." },
  ] },
] as const satisfies readonly { id: string; title: string; optional?: boolean; episodes: readonly Episode[] }[];

export const contentNotesKey = "forge-content-drafts-v1";

const seriesModules: Record<(typeof contentSeries)[number]["id"], readonly string[]> = {
  javascript: ["m06", "m07"],
  typescript: ["m08", "m09"],
  sql: ["m15"],
  postgresql: ["m16", "m27"],
  java: ["m21", "m22", "m23", "m24", "m25"],
  spring: ["m26", "m27"],
  arquitetura: ["m41", "m42", "m52", "m53", "m55"],
  ia: ["m43", "m44", "m45", "m46", "m47", "m48"],
};

export function seriesLessons(id: string) {
  const series = contentSeries.find((candidate) => candidate.id === id);
  if (!series) return [];
  const topics = seriesModules[series.id];
  const featuredDays = new Set(series.episodes.map(({ day }) => Number(day)));
  return formation.days.filter((day) => featuredDays.has(day.number) || day.moduleIds.some((module) => topics.includes(module)));
}

export function frontLessons(id?: string) {
  const front = studyDomains.find((candidate) => candidate.id === id);
  if (!front) return [];
  const modules = new Set<string>(front.modules.filter((module) => module !== "m57"));
  return formation.days.filter((day) => day.moduleIds.some((module) => modules.has(module)));
}

export function contentLesson(item?: string, entry?: string, lesson?: string) {
  const number = item === "trilhas" ? lesson : entry;
  if (!number || !/^[1-9]\d*$/.test(number)) return;
  const day = Number(number);
  if (item === "estudo") return formation.days[day - 1];
  if (item === "trilhas") return frontLessons(entry).find((session) => session.number === day);
  if (item) return seriesLessons(item).find((session) => session.number === day);
}

export function plansAt(item?: string, entry?: string) {
  const series = contentSeries.find((candidate) => candidate.id === item);
  const episode: Episode | undefined = series?.episodes.find((candidate) => candidate.id === entry);
  const legacy = contentIdeas.find((idea) => idea.id === item);
  return { series, episode, legacy };
}
