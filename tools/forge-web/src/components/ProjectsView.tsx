import { useState } from "react";

import type { DashboardData } from "../types";
import { Button } from "./ui/8bit/button";

const milestoneKey = "forge-project-milestones-v1";

type Milestone = {
  id: string;
  title: string;
  evidence: string;
  stage: string;
  unitId?: string;
};

// Os IDs antigos (express, postgres, browser, react, nest, operation, rag) ficam:
// as marcações salvas no navegador usam "projeto/marco".
export const projects: Array<{
  id: string;
  name: string;
  description: string;
  milestones: Milestone[];
}> = [
  {
    id: "project-24-plateia",
    name: "plate.ia",
    description: "Ingressos para eventos pequenos, com mapa de lugares e IA para cada pessoa. Projeto final, em 5 versões.",
    milestones: [
      { id: "escopo", title: "Escopo de uma página", evidence: "Quem organiza eventos leu, corrigiu e concordou. O “antes” foi medido.", stage: "Bloco 1" },
      { id: "desenhos", title: "Banco e reserva desenhados por mim", evidence: "O desenho responde às perguntas do quadro, e você defende cada regra.", stage: "Bloco 1" },
      { id: "reserva", title: "Reserva sem venda dupla", evidence: "Quarenta pedidos pela mesma cadeira deixam uma pessoa com ela.", stage: "Bloco 2 · v1" },
      { id: "papeis", title: "Papéis e isolamento", evidence: "Um organizador não vê evento nem venda do outro.", stage: "Bloco 2 · v1" },
      { id: "telas", title: "Telas da v1", evidence: "Compra inteira pelo teclado, com carregando, vazio e erro.", stage: "Bloco 2 · v1" },
      { id: "no-ar", title: "v1 no ar", evidence: "Os testes de aceite passam no endereço público, com duas cópias da API.", stage: "Bloco 2 · v1" },
      { id: "busca", title: "Busca híbrida medida", evidence: "Tabela de recall por estratégia; só ficou o que melhorou.", stage: "Bloco 3 · v2" },
      { id: "agente", title: "Agente que espera confirmação", evidence: "Texto na conversa não segura lugar, nem com ordem escondida.", stage: "Bloco 3 · v2" },
      { id: "mcp", title: "Servidor MCP de consulta", evidence: "Um cliente de fora consulta as regras e só vê o que pode.", stage: "Bloco 3 · v2" },
      { id: "evals", title: "Evals nas quatro camadas", evidence: "Uma piora plantada reprova o PR.", stage: "Bloco 3 · v2" },
      { id: "pagamento", title: "Pagamento de teste", evidence: "Vinte avisos iguais confirmam uma vez.", stage: "Bloco 4 · v3" },
      { id: "carga", title: "Testes de carga publicados", evidence: "200 pessoas e 50 lugares dão 50 ingressos; o limite e a causa estão em docs/carga.md.", stage: "Bloco 4 · v3" },
      { id: "seguranca", title: "Red team com IA", evidence: "Os testes de ataque passam, e nenhum dos ataques vence em 3 repetições; docs/redteam.md diz o que não foi testado.", stage: "Bloco 4 · v5" },
      { id: "operacao", title: "Painel e restauração", evidence: "Um traceId de ponta a ponta, custo por conversa e um restore cronometrado.", stage: "Bloco 4 · v3" },
      { id: "memoria", title: "Memória e Telegram", evidence: "Mem0 contra a versão simples, com a decisão escrita.", stage: "Bloco 4 · v4" },
      { id: "copiloto", title: "Copiloto de quem organiza", evidence: "Uma proposta aceita muda o evento uma vez; sem o sim, nada muda.", stage: "Bloco 4 · v5" },
      { id: "suporte", title: "Suporte com IA e pessoa", evidence: "A pessoa recebe a conversa inteira, e cada um vê só a sua.", stage: "Bloco 4 · v5" },
      { id: "resultado", title: "Página de resultado", evidence: "Antes, depois, amostra e limites, de evento de verdade.", stage: "Bloco 4" },
    ],
  },
  {
    id: "project-11-ticketatlas",
    name: "TicketAtlas",
    description: "Sistema de treino das aulas: central de chamados. As marcações antigas continuam aqui.",
    milestones: [
      { id: "primeiro-fluxo", title: "Comece aqui · API em HTTP puro", evidence: "Demonstre um POST válido, uma entrada recusada e a listagem. Explique um bug que reproduziu e o teste que protege a correção.", stage: "Treino", unitId: "ts-09" },
      { id: "express", title: "Balcão Express", evidence: "O contrato do ts-09 passa em Express, e um JSON inválido recebe 400.", stage: "Treino" },
      { id: "nest", title: "API em NestJS com Fastify", evidence: "O mesmo contrato passa com o repositório falso e com o real.", stage: "Treino" },
      { id: "postgres", title: "Dados em PostgreSQL", evidence: "Reproduza a migration e prove uma regra com duas transações simultâneas.", stage: "Treino" },
      { id: "auth", title: "Acesso por papel", evidence: "Testes de 401, 403 e de um usuário tentando ler o chamado de outro.", stage: "Treino" },
      { id: "operation", title: "API publicada", evidence: "Ambiente limpo sobe com um comando, e o health check responde no endereço público.", stage: "Treino" },
      { id: "browser", title: "Formulário no navegador", evidence: "Abra um chamado pelo formulário e mostre uma falha visível.", stage: "Treino" },
      { id: "react", title: "Interface React", evidence: "Mostre os estados de carregamento, lista vazia e erro.", stage: "Treino" },
      { id: "ia-fila", title: "Resumo em segundo plano", evidence: "Com o provedor fora do ar, o chamado abre, e o resumo sai depois.", stage: "Treino" },
      { id: "rag", title: "Respostas com fonte", evidence: "Demonstre uma resposta com fonte, um caso sem evidência e um guia que o usuário não pode ver.", stage: "Treino" },
      { id: "evals", title: "Avaliação no CI", evidence: "Uma queda de métrica plantada reprova o PR.", stage: "Treino" },
      { id: "agente", title: "Agente com aprovação", evidence: "Uma ação sem aprovação é recusada pelo código, mesmo com instrução maliciosa.", stage: "Treino" },
      { id: "estornos", title: "Estornos sem duplicar", evidence: "Dois pedidos iguais e simultâneos geram um único estorno.", stage: "Treino" },
      { id: "recuperacao", title: "Custo e recuperação", evidence: "Mostre custo e p95 antes e depois e um restore cronometrado.", stage: "Treino" },
    ],
  },
  {
    id: "project-12-app-treino",
    name: "App de treino",
    description: "Projeto pausado: agente pessoal com regras, MCP e memória.",
    milestones: [
      { id: "regras", title: "Regras e dados", evidence: "Testes de regra e de contrato da API em NestJS sobre PostgreSQL.", stage: "Pausado" },
      { id: "mcp", title: "MCP", evidence: "Cliente MCP de teste chama cada tool com argumentos validados.", stage: "Pausado" },
      { id: "agente", title: "Agente e memória", evidence: "O agente lembra uma preferência entre sessões e esquece quando pedido.", stage: "Pausado" },
      { id: "roteador", title: "Roteador e agentes longos", evidence: "Execução interrompida retoma do checkpoint.", stage: "Pausado" },
      { id: "gateway", title: "AI Gateway", evidence: "Painel de custo e latência; teste de fallback.", stage: "Pausado" },
      { id: "producao", title: "Produção e governança", evidence: "Um tenant nunca vê dado de outro; doc de system design com ADRs.", stage: "Pausado" },
    ],
  },
];

function readMilestones(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(milestoneKey) ?? "[]");
    return Array.isArray(stored) ? stored.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function ProjectsView({ catalog, onOpenUnit }: {
  catalog: DashboardData["projects"];
  onOpenUnit: (id: string) => void;
}) {
  const [delivered, setDelivered] = useState(readMilestones);
  const [error, setError] = useState("");
  const otherProjects = catalog.filter((entry) => !projects.some((project) => project.id === entry.id));

  function mark(key: string, checked: boolean) {
    const next = checked ? [...new Set([...delivered, key])] : delivered.filter((id) => id !== key);
    try {
      localStorage.setItem(milestoneKey, JSON.stringify(next));
      setDelivered(next);
      setError("");
    } catch {
      setError("O navegador não conseguiu salvar o marco.");
    }
  }

  return (
    <section className="roadmap-view" aria-labelledby="projects-title">
      <header className="roadmap-heading">
        <h1 id="projects-title">Projetos</h1>
        <p>Acompanhe as entregas da plate.ia, o projeto final. As marcações são salvas neste navegador.</p>
      </header>
      {error && <p role="alert">{error}</p>}
      <div className="study-columns study-projects">
        {projects.map((project) => {
          const count = project.milestones.filter((item) => delivered.includes(`${project.id}/${item.id}`)).length;
          return (
            <article className="panel study-section" key={project.id}>
              <header>
                <h2>{project.name}</h2>
                <p>{project.description}</p>
                <label className="study-meta" htmlFor={project.id} aria-live="polite">{count} de {project.milestones.length} marcos entregues</label>
                <progress id={project.id} value={count} max={project.milestones.length} />
              </header>
              <ol className="study-list project-milestones">
                {project.milestones.map((item) => {
                  const key = `${project.id}/${item.id}`;
                  return (
                    <li key={key}>
                      <label>
                        <input type="checkbox" checked={delivered.includes(key)} onChange={(event) => mark(key, event.target.checked)} />
                        <span><strong>{item.title}</strong><span>{item.evidence}</span></span>
                      </label>
                      {item.unitId ? (
                        <Button variant="ghost" onClick={() => onOpenUnit(item.unitId!)}>Abrir prática</Button>
                      ) : (
                        <small>{item.stage}</small>
                      )}
                    </li>
                  );
                })}
              </ol>
            </article>
          );
        })}
      </div>
      {otherProjects.length > 0 && (
        <details className="panel study-section">
          <summary>Outros projetos do catálogo</summary>
          <ul>
            {otherProjects.map((project) => (
              <li key={project.id}>{project.title}{project.unlockAfter && <> · Revisão sugerida de {project.unlockAfter}</>}</li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
