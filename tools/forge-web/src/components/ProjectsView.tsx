import { useState } from "react";

import type { DashboardData } from "../types";
import { Button } from "./ui/8bit/button";

const milestoneKey = "forge-project-milestones-v1";

export const projects = [
  {
    id: "project-11-ticketatlas",
    name: "TicketAtlas",
    description: "Gestão de chamados com TypeScript, da primeira rota em Express até NestJS.",
    milestones: [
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
    id: "project-02-ledgerflow",
    name: "LedgerFlow",
    description: "Carteira digital em Java e Spring com transações, eventos e operação.",
    milestones: [
      { id: "java", title: "Regra financeira em Java", evidence: "Mostre o teste que protege uma regra da conta.", day: 95 },
      { id: "spring", title: "API Spring Boot", evidence: "Exponha uma operação e compare o contrato com a API TypeScript.", day: 106 },
      { id: "security", title: "Segurança e transações", evidence: "Proteja o extrato e teste de quem é permitido consultá-lo.", day: 166 },
      { id: "events", title: "Eventos e idempotência", evidence: "Reprocesse um evento sem duplicar o efeito.", day: 382 },
      { id: "cloud", title: "Cloud e recuperação", evidence: "Demonstre deploy, observabilidade e restauração.", day: 403 },
      { id: "portfolio", title: "Arquitetura e portfólio", evidence: "Defenda uma decisão registrada no ADR.", day: 483 },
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

export function ProjectsView({ catalog, onOpenDay }: {
  catalog: DashboardData["projects"];
  onOpenDay: (day: number) => void;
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
        <p>Acompanhe as entregas do TicketAtlas e do LedgerFlow. As marcações são salvas neste navegador.</p>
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
                      <Button variant="ghost" onClick={() => onOpenDay(item.day)}>Dia {item.day}</Button>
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
