import { TheoryReader } from "../TheoryReader";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  FolderKanban,
  GitFork,
  Layers,
} from "lucide-react";
import type { ReactNode } from "react";
import Markdown from "react-markdown";

import {
  dsaSelection,
  dsaSolved,
  nextDsaDay,
  readDsaAccepted,
  type DsaAccepted,
} from "../../lib/dsa-practice";
import {
  directoryAt,
  listDirectory,
  milestoneStorageKey,
  projectSlug,
  readLocal,
  unitTracks,
} from "../../lib/forge-directories";
import { resolveForgePath } from "../../lib/forge-commands";
import { screenMap } from "../../lib/forge-help";
import type { Details } from "../../lib/forge-screen";
import { formatStudyDuration } from "../../lib/ide-status";
import { projectGroups, projectProgression, type ProjectGroup } from "../../lib/project-progression";
import type { AlgorithmsData, DashboardData } from "../../types";
import { ExerciseTabs } from "./ExerciseTabs";
import { TodayOverview } from "./TodayOverview";
import { RichMarkdown } from "../RichMarkdown";
import { AlgorithmWorkbench } from "../AlgorithmWorkbench";
import { projects } from "../ProjectsView";

type LinkRow = {
  id: string;
  title: string;
  description?: string;
  path: string;
  done?: boolean;
  current?: boolean;
};

function Progress({ label, percent }: { label: string; percent: number }) {
  const value = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div className="desktop-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
      <i style={{ width: `${value}%` }} />
    </div>
  );
}

function StudyList({
  rows,
  onOpen,
}: {
  rows: LinkRow[];
  onOpen: (path: string) => void;
}) {
  if (!rows.length) return null;
  return (
    <ul className="desktop-study-list">
      {rows.map(({ id, title, description, path, done, current }) => (
        <li key={id} className={current ? "is-current" : done ? "is-done" : undefined}>
          <button type="button" data-path={path} onClick={() => onOpen(path)}>
            {done ? (
              <Check size={17} className="desktop-complete" />
            ) : (
              <BookOpen size={17} />
            )}
            <span>
              <strong>{title}</strong>
              {description && <small>{description}</small>}
              {done && <small className="sr-only">Concluído</small>}
            </span>
            {current && <span className="desktop-study-badge">continuar</span>}
            <ChevronRight size={16} />
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Os 40 essenciais por padrão. O banco completo fica dobrado no fim. */
function DsaList({ data, onOpen }: { data: AlgorithmsData; onOpen: (path: string) => void }) {
  const completed = new Set(data.completedDays);
  const { patterns, done, total, nextDay } = data.essentials;
  const row = (day: number): LinkRow => {
    const practice = dsaSelection(data, day).practice;
    return {
      id: String(day), title: practice?.title ?? `Sessão ${day}`,
      description: practice?.source ? `Abre em ${practice.source}` : "Editor e testes aqui",
      path: `/algoritmos/${day}/1`, done: completed.has(day), current: day === nextDay,
    };
  };
  return (
    <>
      <p className="desktop-page-meta">
        {done} de {total} problemas essenciais · 4 por padrão, cerca de 1 h por semana
      </p>
      <Progress label="Progresso nos essenciais" percent={Math.round((100 * done) / total)} />
      {patterns.map((pattern) => {
        const ready = pattern.days.filter((day) => completed.has(day)).length;
        return (
          <details key={pattern.id} className="desktop-folded" open={nextDay !== null && pattern.days.includes(nextDay)}>
            <summary>{pattern.title} · {ready}/{pattern.days.length}</summary>
            <StudyList onOpen={onOpen} rows={pattern.days.map(row)} />
          </details>
        );
      })}
      <details className="desktop-folded">
        <summary>Banco para a maratona · {data.calendar.length} sessões, opcional</summary>
        <StudyList
          onOpen={onOpen}
          rows={data.calendar.map((entry) => ({
            id: String(entry.day), title: entry.concept,
            description: `Sessão ${entry.day}${completed.has(entry.day) ? " · concluída" : ""}`,
            path: `/algoritmos/${entry.day}`, done: completed.has(entry.day),
          }))}
        />
      </details>
    </>
  );
}

type Props = {
  path: string;
  title: string;
  body: string[];
  data: DashboardData;
  details?: Details;
  onOpen: (path: string) => void;
  onSolved: (id: string, accepted?: DsaAccepted) => void;
  onCheck: (done: boolean) => void;
};

export function DesktopPages({
  path,
  title,
  body,
  data,
  details,
  onOpen,
  onSolved,
  onCheck,
}: Props) {
  const route = directoryAt(path);
  const parent = path.split("/").slice(0, -1).join("/") || "/";
  const go = (child: string) => `${path === "/" ? "" : path}/${child}`;
  const project =
    route.item && data.projects.find((entry) => projectSlug(entry.id) === route.item);
  let content: ReactNode;
  if (path === "/") {
    title = "Hoje";
    content = (
      <>
        <TodayOverview data={data} onOpen={onOpen} />
        <p className="desktop-page-meta">
          {data.stats.days} dias de estudo · {data.stats.completedUnits} unidades
          concluídas
        </p>
        <StudyList
          onOpen={onOpen}
          rows={[
            {
              id: "trilha",
              title: "Trilha completa",
              description: "Os 4 blocos e, no fim, o conteúdo guardado",
              path: "/trilha",
            },
            {
              id: "semana",
              title: "Plano da semana",
              description: "Metas por frente",
              path: "/semana",
            },
          ]}
        />
      </>
    );
  } else if (route.section === "mapa") {
    title = "Recursos";
    content = (
      <StudyList
        onOpen={onOpen}
        rows={Object.values(screenMap)
          .filter(
            ([target]) => target !== "/" && target !== "/mapa" && target !== "/linux",
          )
          .map(([path, title, description]) => ({ id: path, title, description, path }))}
      />
    );
  } else if (route.section === "progresso") {
    title = "Histórico de estudo";
    const sessions = details?.sessions ?? data.recentSessions;
    content = (
      <>
        <p className="desktop-page-meta">
          {data.stats.days} dias de estudo · {data.stats.completedUnits} unidades
          concluídas
        </p>
        {sessions.length ? (
          <ol className="desktop-session-history desktop-history-list">
            {sessions.map((session) => (
              <li key={session.id}>
                <span>
                  {session.summary}
                  <small>
                    <time dateTime={session.date}>
                      {session.date.split("-").reverse().join("/")}
                    </time>
                    {session.unitId
                      ? " · " +
                        (data.units.find((unit) => unit.id === session.unitId)?.title ??
                          session.unitId)
                      : ""}
                  </small>
                </span>
                <strong>
                  {formatStudyDuration(session.durationSeconds ?? session.minutes * 60)}
                </strong>
              </li>
            ))}
          </ol>
        ) : (
          <p>As sessões encerradas aparecem aqui.</p>
        )}
      </>
    );
  } else if (route.section === "projetos" && !route.item) {
    const rowsOf = (group: ProjectGroup) =>
      projectProgression
        .filter((stage) => stage.group === group)
        .flatMap((stage) => {
          const item = data.projects.find((entry) => projectSlug(entry.id) === stage.id);
          return item
            ? [
                {
                  id: stage.id,
                  title: item.title,
                  description: `${stage.scope} · ${stage.hours} h · ${stage.result} Pronto quando: ${stage.done}`,
                  path: go(stage.id),
                  done: item.completed,
                },
              ]
            : [];
        });
    const listed = new Set<string>(projectProgression.map((stage) => stage.id));
    const archived = data.projects.filter((entry) => !listed.has(projectSlug(entry.id)));
    const active = [...rowsOf("mini"), ...rowsOf("principal")];
    const kept = [
      ...rowsOf("grande"),
      ...rowsOf("opcional"),
      ...archived.map((entry) => ({
        id: entry.id,
        title: entry.title,
        path: go(projectSlug(entry.id)),
        done: entry.completed,
      })),
    ];
    content = (
      <>
        <p className="desktop-page-meta">
          {active.filter((entry) => entry.done).length} de {active.length} entregas do
          caminho principal. O foco é a plate.ia; cada miniprojeto ensina uma peça dela.
        </p>
        {(["principal", "mini"] as const).map((id) => (
          <section key={id}>
            <h2>{projectGroups.find((group) => group.id === id)!.title}</h2>
            <StudyList rows={rowsOf(id)} onOpen={onOpen} />
          </section>
        ))}
        <details className="desktop-folded">
          <summary>Ideias guardadas · {kept.length} projetos, fora do caminho</summary>
          <StudyList rows={kept} onOpen={onOpen} />
        </details>
      </>
    );
  } else if (route.section === "projetos" && project) {
    const projectDetails = projects.find((entry) => projectSlug(entry.id) === route.item);
    const milestone = projectDetails?.milestones.find(
      (entry) => entry.id === route.exercise,
    );
    const marks = readLocal<string[]>(milestoneStorageKey, []);
    if (milestone && projectDetails) {
      const done = marks.includes(`${projectDetails.id}/${milestone.id}`);
      content = (
        <>
          <p>{milestone.evidence}</p>
          {milestone.unitId && (
            <button type="button" onClick={() => onOpen(`/unidade/${milestone.unitId}`)}>
              Abrir prática em TypeScript
            </button>
          )}
          <button
            type="button"
            className="desktop-primary"
            onClick={() => onCheck(!done)}
          >
            <Check size={16} />
            {done ? "Retirar marcação" : "Marcar entrega concluída"}
          </button>
        </>
      );
    } else {
      content = (
        <>
          {projectDetails && (
            <StudyList
              onOpen={onOpen}
              rows={projectDetails.milestones.map((entry) => ({
                id: entry.id,
                title: entry.title,
                description: entry.evidence,
                path: go(entry.id),
                done: marks.includes(`${projectDetails.id}/${entry.id}`),
              }))}
            />
          )}
          <div className="desktop-lesson-content">
            <RichMarkdown>{project.markdown.replace(/^# .*\r?\n+/, "")}</RichMarkdown>
          </div>
        </>
      );
    }
  } else if (route.section === "unidade" && !route.item) {
    title = route.track ? (unitTracks[route.track] ?? "Exercícios") : "Exercícios";
    content = (
      <StudyList
        onOpen={onOpen}
        rows={
          route.track
            ? data.units
                .filter((entry) => entry.track === route.track)
                .map((entry) => ({
                  id: entry.id,
                  title: entry.title,
                  description: [
                    `${entry.exerciseCount} exercícios`,
                    `~${entry.estimatedHours}h`,
                    entry.testsPassed ? `${entry.testsPassed} testes passando` : "",
                    entry.status === "completed"
                      ? entry.evidence === "tests" ? "concluída · testes passaram" : "concluída · marcada por mim"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" · "),
                  path: go(entry.id),
                  done: entry.status === "completed",
                  current: entry.id === data.currentUnit?.id,
                }))
            : Object.entries(unitTracks).map(([id, label]) => ({
                id,
                title: label,
                path: go(id),
              }))
        }
      />
    );
  } else if (route.section === "trilha" && details?.trail && !route.exercise) {
    const trail = details.trail;
    const node = trail.nodes.find((entry) => entry.id === route.item);
    const nodeRow = (entry: (typeof trail.nodes)[number]) => ({
      id: entry.id,
      title: entry.title,
      description: `${entry.shortTitle ?? ""} · ${entry.percent}%`,
      path: go(entry.id),
      done: entry.state === "done",
      current: entry.state === "current",
    });
    const phaseNode = (phase: number) =>
      trail.nodes.find((entry) => entry.kind === "phase" && entry.phase === phase);
    const dsaNodes = trail.nodes.filter((entry) => entry.kind === "dsa");
    content = node ? (
      <>
        {node.who && <p className="desktop-page-meta">{node.becomes}</p>}
        <Progress label={`Progresso: ${node.title}`} percent={node.percent} />
        <StudyList
          onOpen={onOpen}
          rows={node.kind === "dsa" ? [{ id: "dsa", title: "Abrir os 40 problemas essenciais", path: "/algoritmos" }] : node.items.map((entry) => ({
            id: entry.id,
            title: entry.label,
            description: entry.detail,
            path:
              entry.project
                  ? "/projetos/" + entry.project
                  : entry.unitId
                    ? "/unidade/" + entry.unitId
                    : go(entry.id),
            done: entry.done,
          }))}
        />
      </>
    ) : (
      <>
        <p className="desktop-page-meta">
          {trail.sheet.level.name} · trilha {trail.sheet.xpPercent}% ·{" "}
          {trail.sheet.phasesDone} de {trail.sheet.phasesTotal} fases
        </p>
        <Progress label="Progresso da trilha" percent={trail.sheet.xpPercent} />
        {trail.levels
          .filter((level) => !level.parallel)
          .map((level) => (
            <section key={level.id}>
              <h2>{level.name}</h2>
              <StudyList
                onOpen={onOpen}
                rows={level.phases.flatMap((phase) => {
                  const entry = phaseNode(phase);
                  return entry ? [nodeRow(entry)] : [];
                })}
              />
            </section>
          ))}
        <section>
          <h2>Ao lado da trilha</h2>
          <StudyList
            onOpen={onOpen}
            rows={dsaNodes.map((entry) => ({
              id: entry.id,
              title: entry.title,
              description: trail.sheet.dsa.essentials
                ? `${trail.sheet.dsa.essentials.done} de ${trail.sheet.dsa.essentials.total} problemas · 1 h por semana`
                : undefined,
              path: "/algoritmos",
            }))}
          />
        </section>
        <details className="desktop-folded">
          <summary>Conteúdo guardado · não conta no percentual</summary>
          {trail.levels
            .filter((level) => level.parallel)
            .map((level) => (
              <section key={level.id}>
                <h2>{level.name}</h2>
                <StudyList
                  onOpen={onOpen}
                  rows={level.phases.flatMap((phase) => {
                    const entry = phaseNode(phase);
                    return entry ? [{ ...nodeRow(entry), description: `${entry.percent}%` }] : [];
                  })}
                />
              </section>
            ))}
        </details>
      </>
    );
  } else if (route.section === "trilha" && details?.trail) {
    const node = details.trail.nodes.find((entry) => entry.id === route.item);
    const topic = node?.items.find((entry) => entry.id === route.exercise);
    if (topic) title = topic.label;
    content = topic && (
      <TheoryReader
        key={topic.id}
        itemId={topic.id}
        nodeTitle={node?.title}
        done={topic.done}
        onCheck={onCheck}
      />
    );
  } else if (route.section === "algoritmos" && details?.algorithms) {
    const day = Number(
      route.item ?? nextDsaDay(details.algorithms),
    );
    const { session, practice } = dsaSelection(details.algorithms, day, route.exercise);
    if (!route.item || !route.exercise || !practice) {
      const accepted = readDsaAccepted();
      if (!route.item) title = "DSA em C++";
      content = !route.item ? (
        <DsaList data={details.algorithms} onOpen={onOpen} />
      ) : (
        <StudyList
          onOpen={onOpen}
          rows={["1", "2"].flatMap((slot) => {
            const entry = dsaSelection(details.algorithms!, day, slot).practice;
            return entry
              ? [
                  {
                    id: slot,
                    title: entry.title,
                    description: dsaSolved(entry, accepted) ? `${entry.topic} · aceito` : entry.topic,
                    path: go(slot),
                    done: dsaSolved(entry, accepted),
                  },
                ]
              : [];
          })}
        />
      );
    } else {
      title = practice.title;
      content = (
        <>
          <div className="desktop-dsa-layout">
            <div className="desktop-dsa-statement">
              <div className="desktop-lesson-content">
                {session?.lesson && (
                  <p>
                    Aula da sessão:{" "}
                    <a href={session.lesson.url} target="_blank" rel="noreferrer">
                      {session.lesson.title}
                    </a>
                    {session.lesson.exercises && (
                      <>
                        {" · "}
                        <a
                          href={session.lesson.exercises}
                          target="_blank"
                          rel="noreferrer"
                        >
                          lista de exercícios da aula
                        </a>
                      </>
                    )}
                  </p>
                )}
                <Markdown>{practice.statement}</Markdown>
                {practice.url && (
                  <p>
                    <a href={practice.url} target="_blank" rel="noreferrer">
                      Abrir enunciado original ({practice.source})
                    </a>
                  </p>
                )}
              </div>
              {practice.sampleInput !== undefined && (
                <dl className="desktop-exercise-example">
                  <div>
                    <dt>Entrada</dt>
                    <dd>
                      <pre>{practice.sampleInput}</pre>
                    </dd>
                  </div>
                  <div>
                    <dt>Saída esperada</dt>
                    <dd>
                      <pre>{practice.sampleOutput}</pre>
                    </dd>
                  </div>
                </dl>
              )}
              {practice.guidance && (
                <details className="desktop-exercise-hint">
                  <summary>Ver dica</summary>
                  <p>{practice.guidance}</p>
                </details>
              )}
            </div>
            <ExerciseTabs key={practice.id} exercise={"dsa/" + practice.id}>
              <AlgorithmWorkbench
                practiceId={practice.id}
                appearance="study"
                onSolved={onSolved}
              />
            </ExerciseTabs>
          </div>
        </>
      );
    }
  } else {
    const entries = listDirectory(path, data, details ?? {}).filter(
      (entry) => entry.endsWith("/") && entry !== "../",
    );
    const links = new Map(
      entries.map((entry) => {
        const id = entry.slice(0, -1);
        const path = go(id);
        return [path, { id, title: id.replaceAll("-", " "), path }];
      }),
    );
    for (const line of body) {
      const link = line.match(/\$ cd\s+([\w./-]+)(?:\s{2,}([^$]+))?/);
      if (!link || link[1] === "..") continue;
      const target = resolveForgePath(path, link[1]);
      links.set(target, {
        id: target,
        path: target,
        title:
          link[2]?.trim() ||
          link[1].split("/").filter(Boolean).at(-1)?.replaceAll("-", " ") ||
          "Início",
      });
    }
    const text = body
      .flatMap((line) => {
        const content = line.split(/\s*\$\s+/)[0].trimEnd();
        if (!content || /^(?:cd |help |map$)/.test(content.trimStart())) return [];
        return [
          content
            .replace(/^>>\s*/, "## ")
            .replace(/^\[(x| )\]\s*/i, (_match, mark) => (mark === "x" ? "✓ " : "")),
        ];
      })
      .join("\n\n");
    content = (
      <>
        {text && (
          <div className="desktop-lesson-content">
            <Markdown>{text}</Markdown>
          </div>
        )}
        <StudyList onOpen={onOpen} rows={[...links.values()]} />
      </>
    );
  }
  const Icon =
    route.section === "projetos"
      ? FolderKanban
      : route.section === "algoritmos"
        ? GitFork
        : route.section === "unidade"
          ? Code2
          : Layers;
  return (
    <article className="desktop-page" key={path}>
      {path !== "/" && (
        <button
          type="button"
          className="desktop-page-back"
          onClick={() => onOpen(parent)}
        >
          <ChevronLeft size={16} /> Voltar
        </button>
      )}
      <h1>
        <Icon size={25} />
        {title}
      </h1>
      {content}
    </article>
  );
}
