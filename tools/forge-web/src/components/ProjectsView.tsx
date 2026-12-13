import { useState } from "react";

import type { DashboardData } from "../types";
import { Button } from "./ui/8bit/button";

const milestoneKey = "forge-project-milestones-v1";

type Milestone = {
  id: string;
  title: string;
  evidence: string;
} & ({ day: number; unitId?: never } | { unitId: string; day?: never });

export const projects: Array<{
  id: string;
  name: string;
  description: string;
  milestones: Milestone[];
}> = [
  {
    id: "project-11-ticketatlas",
    name: "TicketAtlas",
    description: "Gestão de chamados em TypeScript, com testes e debugging desde a primeira rota.",
    milestones: [
      { id: "primeiro-fluxo", title: "Comece aqui · API com testes", evidence: "Demonstre um POST válido, uma entrada recusada e a listagem. Explique um bug que reproduziu e o teste que protege a correção.", unitId: "ts-09" },
      { id: "express", title: "API Express", evidence: "Mostre uma transição de status aceita e outra recusada.", day: 39 },
      { id: "postgres", title: "Dados em PostgreSQL", evidence: "Reproduza a migration e teste a regra do banco.", day: 40 },
      { id: "browser", title: "Interface HTML, CSS e DOM", evidence: "Abra um chamado pelo formulário e mostre uma falha visível.", day: 55 },
      { id: "react", title: "Interface React", evidence: "Mostre os estados de carregamento, lista e erro.", day: 62 },
      { id: "nest", title: "Módulo em NestJS", evidence: "Preserve um caso de aceitação da versão Express.", day: 90 },
      { id: "operation", title: "Operação e diagnóstico", evidence: "Reproduza o ambiente com Compose e investigue um erro pelos logs.", day: 179 },
      { id: "rag", title: "RAG em TypeScript", evidence: "Demonstre uma resposta com fontes e um caso sem evidência.", day: 183 },
    ],
  },
  {
    id: "project-12-app-treino",
    name: "App de treino",
    description: "Agente pessoal ponta a ponta: regras, MCP, memória, gateway e produção.",
    milestones: [
      { id: "regras", title: "Regras e dados", evidence: "Testes de regra e de contrato da API em NestJS sobre PostgreSQL.", day: 200 },
      { id: "mcp", title: "MCP", evidence: "Cliente MCP de teste chama cada tool com argumentos validados.", day: 210 },
      { id: "agente", title: "Agente e memória", evidence: "O agente lembra uma preferência entre sessões e esquece quando pedido.", day: 225 },
      { id: "roteador", title: "Roteador e agentes longos", evidence: "Execução interrompida retoma do checkpoint.", day: 240 },
      { id: "gateway", title: "AI Gateway", evidence: "Painel de custo e latência; teste de fallback.", day: 255 },
      { id: "producao", title: "Produção e governança", evidence: "Um tenant nunca vê dado de outro; doc de system design com ADRs.", day: 270 },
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

export function ProjectsView({ catalog, onOpenDay, onOpenUnit }: {
  catalog: DashboardData["projects"];
  onOpenDay: (day: number) => void;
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
                      {item.day !== undefined ? (
                        <Button variant="ghost" onClick={() => onOpenDay(item.day)}>Dia {item.day}</Button>
                      ) : (
                        <Button variant="ghost" onClick={() => onOpenUnit(item.unitId)}>Abrir prática</Button>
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
