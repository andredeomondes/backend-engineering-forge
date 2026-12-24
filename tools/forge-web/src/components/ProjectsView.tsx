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
    id: "project-11-ticketatlas",
    name: "TicketAtlas",
    description: "Central de chamados com respostas baseadas em guias e um agente que propõe ações.",
    milestones: [
      { id: "primeiro-fluxo", title: "Comece aqui · API em HTTP puro", evidence: "Demonstre um POST válido, uma entrada recusada e a listagem. Explique um bug que reproduziu e o teste que protege a correção.", stage: "Etapa 1 · 1.3", unitId: "ts-09" },
      { id: "express", title: "Balcão Express", evidence: "O contrato do ts-09 passa em Express, e um JSON inválido recebe 400.", stage: "Etapa 1 · 1.4" },
      { id: "nest", title: "API em NestJS com Fastify", evidence: "O mesmo contrato passa com o repositório falso e com o real.", stage: "Etapa 1 · 1.5 e 1.7" },
      { id: "postgres", title: "Dados em PostgreSQL", evidence: "Reproduza a migration e prove uma regra com duas transações simultâneas.", stage: "Etapa 1 · 1.6" },
      { id: "auth", title: "Acesso por papel", evidence: "Testes de 401, 403 e de um usuário tentando ler o chamado de outro.", stage: "Etapa 1 · 1.8" },
      { id: "operation", title: "API publicada", evidence: "Ambiente limpo sobe com um comando, e o health check responde no endereço público.", stage: "Etapa 1 · 1.9" },
      { id: "browser", title: "Formulário no navegador", evidence: "Abra um chamado pelo formulário e mostre uma falha visível.", stage: "Etapa 2 · 2.3" },
      { id: "react", title: "Interface React", evidence: "Mostre os estados de carregamento, lista vazia e erro.", stage: "Etapa 2 · 2.3" },
      { id: "ia-fila", title: "Resumo em segundo plano", evidence: "Com o provedor fora do ar, o chamado abre, e o resumo sai depois.", stage: "Etapa 2 · 2.4 a 2.6" },
      { id: "rag", title: "Respostas com fonte", evidence: "Demonstre uma resposta com fonte, um caso sem evidência e um guia que o usuário não pode ver.", stage: "Etapa 3 · 3.4 a 3.7" },
      { id: "evals", title: "Avaliação no CI", evidence: "Uma queda de métrica plantada reprova o PR.", stage: "Etapa 3 · 3.8" },
      { id: "agente", title: "Agente com aprovação", evidence: "Uma ação sem aprovação é recusada pelo código, mesmo com instrução maliciosa.", stage: "Etapa 4 · 4.1 a 4.3 e 4.5" },
      { id: "estornos", title: "Estornos sem duplicar", evidence: "Dois pedidos iguais e simultâneos geram um único estorno.", stage: "Etapa 4 · 4.4" },
      { id: "recuperacao", title: "Custo e recuperação", evidence: "Mostre custo e p95 antes e depois e um restore cronometrado.", stage: "Etapa 4 · 4.6 e 4.8" },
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
        <p>Acompanhe as entregas do TicketAtlas e do App de treino. As marcações são salvas neste navegador.</p>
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
