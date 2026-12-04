import { useState } from "react";

import plan from "../../../../docs/curriculum/formation-plan.json";
import { readBrowserFormationDays } from "../lib/roadmap-progress";
import { studyDomains } from "../lib/study-domains";
import type { UnitSummary } from "../types";
import { Button } from "./ui/8bit/button";

const modeLabels: Record<string, string> = {
  core: "Núcleo", advanced: "Aprofundamento", parallel: "Prática recorrente", optional: "Opcional", trail: "Trilha (sem roteiro por dia)",
};
type Props = {
  units: UnitSummary[];
  onOpenDay: (day: number) => void;
  onOpenUnit: (id: string) => Promise<void>;
  onOpenAlgorithms: () => void;
  onOpenProjects: () => void;
};

const dayById = new Map(plan.days.map((day) => [day.id, day]));
const moduleById = new Map(plan.modules.map((module) => [module.id, module]));

export function FormationView({ units, onOpenDay, onOpenUnit, onOpenAlgorithms, onOpenProjects }: Props) {
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState("all");
  const [domainId, setDomainId] = useState("all");
  const [completedDays] = useState(() => new Set(readBrowserFormationDays()));
  const [error, setError] = useState("");
  const [opening, setOpening] = useState(false);
  const domain = studyDomains.find((item) => item.id === domainId);
  const domainModules = domain ? new Set<string>(domain.modules) : null;
  const query = search.trim().toLocaleLowerCase("pt-BR");
  const modules = plan.modules.filter((module) =>
    (!domainModules || domainModules.has(module.id)) &&
    (mode === "all" || module.mode === mode) &&
    `${module.title} ${module.topics.join(" ")} ${module.unitIds.join(" ")}`.toLocaleLowerCase("pt-BR").includes(query));
  const relatedDays = domain
    ? plan.days.filter((day) => day.moduleIds.some((id) => domainModules?.has(id)))
    : [];
  const nextDay = relatedDays.find((day) => !completedDays.has(day.number));
  const relatedUnitIds = new Set(domain?.modules.flatMap((id) => moduleById.get(id)?.unitIds ?? []));
  const completedUnits = units.filter((unit) => relatedUnitIds.has(unit.id) && unit.status === "completed");

  async function openUnit(id: string) {
    setOpening(true);
    setError("");
    try { await onOpenUnit(id); }
    catch { setError("Não foi possível abrir a unidade. Tente novamente."); }
    finally { setOpening(false); }
  }

  return <section className="roadmap-view" aria-labelledby="formation-title">
    <header className="roadmap-heading">
      <h1 id="formation-title">Mapa de competências</h1>
      <p>Explore as sete frentes de estudo e encontre a próxima prática de cada uma.</p>
    </header>
    <div className="study-domains" role="group" aria-label="Frentes de estudo">
      <button type="button" aria-pressed={!domain} onClick={() => setDomainId("all")}>Todas as frentes</button>
      {studyDomains.map(({ id, title, icon: Icon }) => (
        <button key={id} type="button" aria-pressed={domainId === id} onClick={() => setDomainId(id)}>
          <Icon size={17} aria-hidden="true" /> {title}
        </button>
      ))}
    </div>
    {domain && <section className="panel study-section" aria-labelledby="selected-domain">
      <div>
        <h2 id="selected-domain">{domain.title}</h2>
        <p>{domain.description}</p>
      </div>
      <p>
        {relatedDays.filter((day) => completedDays.has(day.number)).length} de {relatedDays.length} sessões relacionadas marcadas
        {relatedUnitIds.size > 0 && <> · {completedUnits.length} de {relatedUnitIds.size} unidades concluídas</>}
      </p>
      {completedUnits.length > 0 && <details>
        <summary>Ver unidades concluídas</summary>
        <ul>{completedUnits.map((unit) => <li key={unit.id}>{unit.title}</li>)}</ul>
      </details>}
      <p><strong>Evidência sugerida.</strong> {domain.evidence}</p>
      <div className="roadmap-actions">
        {nextDay && <Button onClick={() => onOpenDay(nextDay.number)}>Ver Dia {nextDay.number}</Button>}
        {domain.id === "dsa" && <Button variant="secondary" onClick={onOpenAlgorithms}>Abrir prática de algoritmos</Button>}
        {domain.id === "projects" && <Button variant="secondary" onClick={onOpenProjects}>Ver marcos dos projetos</Button>}
      </div>
    </section>}
    <div className="panel formation-controls">
      <label htmlFor="formation-search">Buscar assunto ou unidade</label>
      <input id="formation-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Ex.: Java, JDBC, ts-04, Linux" />
      <label htmlFor="formation-mode">Parte da formação</label>
      <select id="formation-mode" value={mode} onChange={(event) => setMode(event.target.value)}>
        <option value="all">Toda a formação</option>
        {Object.entries(modeLabels).map(([value,label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <p role="status">{modules.length} módulos encontrados</p>
      {error && <p role="alert">{error}</p>}
    </div>
    {!domain && <details className="panel formation-audit">
      <summary>Auditoria dos exercícios existentes</summary>
      <p>JS: 27 unidades · TS: 8 unidades / 128 missões · Node: 7 unidades · SQL: 8 unidades · Java: 3 unidades iniciais.</p>
      <p>TS cobre a base da linguagem; aplicações profissionais têm sessões próprias. Java é parcial: I/O, JDBC e HTTP são planejados antes de Spring. Linux e C têm briefs, ainda sem suítes próprias preparadas.</p>
    </details>}
    <div className="roadmap-blocks formation-modules">
      {modules.map((module) => {
        const sessions = module.sessionIds.flatMap((id) => dayById.get(id) ?? [])
          .sort((first, second) => first.number - second.number);
        return <details className="panel" key={module.id}>
          <summary>{module.number}. {module.title} · {modeLabels[module.mode]}</summary>
          <p><strong>Disponibilidade:</strong> {module.delivery}</p>
          <p><strong>Pré-requisitos recomendados:</strong> {module.prerequisites.map((id) => moduleById.get(id)?.title).join("; ") || "Diagnóstico e projeto ativo"}.</p>
          <ul>{module.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
          <p><strong>Evidência:</strong> {module.evidence}</p>
          <div className="roadmap-actions">
            {module.unitIds.map((id) => <Button key={id} variant="secondary" disabled={opening} onClick={() => void openUnit(id)}>Abrir {id}</Button>)}
          </div>
          {sessions.length > 0 && <>
            <label htmlFor={`session-${module.id}`}>Dias relacionados ao módulo</label>
            <select id={`session-${module.id}`} defaultValue="" onChange={(event) => {
              if (event.target.value) onOpenDay(Number(event.target.value));
            }}>
              <option value="">Escolher um dia</option>
              {sessions.map((day) => <option key={day.id} value={day.number}>Dia {day.number} · {day.focus}</option>)}
            </select>
          </>}
        </details>;
      })}
    </div>
    {(!domain || domain.id === "projects") && <>
    <h2>Extensões por escolha</h2>
    <p>Sequências independentes. A carga é planejada ao escolher uma extensão; elas não contam nos {plan.totalDays} dias.</p>
    <div className="roadmap-blocks">
      {plan.extensions.map((branch) => <details className="panel" key={branch.title}>
        <summary>{branch.title} · {branch.sessions.length} sessões</summary>
        <ol>{branch.sessions.map((session) => <li key={session.number}><strong>{session.focus}.</strong> {session.practice} {session.evidence}</li>)}</ol>
      </details>)}
    </div>
    </>}
  </section>;
}
