import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

import plan from "../../../../docs/curriculum/formation-plan.json";
import notebook from "../../../../docs/curriculum/theory-notebook.md?raw";
import browserTheory from "../../../../docs/curriculum/browser-foundations.md?raw";
import { formationStorageKey, nextStudyDay, readBrowserFormationDays, setStudyStart } from "../lib/roadmap-progress";
import type { UnitSummary } from "../types";
import { Button } from "./ui/8bit/button";

const days = plan.days;
const blocks: Array<{ title: string; days: typeof days }> = [];
for (const day of days) {
  const previous = blocks.at(-1);
  if (previous?.days.at(-1)?.block === day.block) previous.days.push(day);
  else blocks.push({ title: day.block, days: [day] });
}
for (const block of blocks) block.title = `${block.days[0].number}–${block.days.at(-1)!.number} · ${block.title}`;
const theoryByDay = new Map(
  Array.from(
    (notebook + "\n" + browserTheory).matchAll(/^## Dia (\d+) — (.+)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm),
    ([, number, title, body]) => [Number(number), { title, body: body.trim() }] as const,
  ),
);

function binderFor(focus: string) {
  if (/\b(?:rag|llm|mcp|python|evals|ia|spring ai|job|embeddings)\b/i.test(focus))
    return "Automação e IA";
  if (/\b(?:sql-\d+|sql|postgresql|migrations|joins|pgvector)\b/i.test(focus))
    return "SQL e PostgreSQL";
  if (/\b(?:html|css|dom|eventos|react|vite|formulário|interface|acessibilidade)\b/i.test(focus))
    return "React e web";
  if (/\b(?:java-\d+|java|spring|jpa|ledgerflow|junit)\b/i.test(focus))
    return "Java e Spring";
  if (/\b(?:ponteiros|malloc|socket|structs|heap|linguagem c|http c)\b/i.test(focus))
    return "C, memória e protocolos";
  if (/\b(?:linux|docker|terraform|ci|ssh|systemd|bash|git|pipeline)\b/i.test(focus))
    return "Linux, Git e DevOps";
  if (/\b(?:js-\d+|ts-\d+|node-\d+|javascript|typescript|node|express|nestjs)\b/i.test(focus))
    return "JS, TS e Node";
  return "Arquitetura e produção";
}

type Props = {
  units: UnitSummary[];
  onOpenUnit: (id: string) => Promise<void>;
  mode?: "today" | "roadmap";
  initialDay?: number;
  onOpenMission: () => void;
  onOpenToday: () => void;
};

export function RoadmapView({ units, onOpenUnit, mode = "roadmap", initialDay, onOpenMission, onOpenToday }: Props) {
  const [completed, setCompleted] = useState(readBrowserFormationDays);
  const [browsedDay, setSelected] = useState(
    () => initialDay ?? nextStudyDay(days, new Set(completed))?.number ?? days.length,
  );
  const [openingUnit, setOpeningUnit] = useState(false);
  const [error, setError] = useState("");
  const [copiedDay, setCopiedDay] = useState<number | null>(null);
  const dayHeading = useRef<HTMLHeadingElement>(null);
  const currentDay = nextStudyDay(days, new Set(completed));
  const isToday = mode === "today";
  const selected = isToday ? (currentDay?.number ?? days.length) : browsedDay;
  const day = days[selected - 1];
  const theory = theoryByDay.get(selected);
  const technicalMinutes = day.technicalMinutes;
  const block = blocks.find((entry) => entry.days.includes(day))!;
  const references = new Set(
    [...day.unitIds, ...(`${day.focus} ${day.practice}`.match(/\b(?:js|ts|node|sql|java)-\d{2}\b/g) ?? [])],
  );
  const linkedUnits = units.filter((unit) => references.has(unit.id));
  const isComplete = completed.includes(selected);

  function openDay(number: number) {
    setSelected(number);
    setError("");
    dayHeading.current?.focus();
  }

  function resumeFromDay() {
    try {
      setStudyStart(day.id);
      onOpenToday();
    } catch {
      setError("O navegador não conseguiu salvar o ponto de retomada.");
    }
  }

  async function copyEnglishPrompt() {
    const prompt = `Treine inglês falado comigo no Dia ${day.number} por 20 minutos. Tema: ${day.english} Use 2 minutos para explicar a estrutura com um exemplo, 15 para conversar e 3 para feedback. Faça uma pergunta de cada vez, espere minha resposta em voz alta e ajuste a dificuldade. No fim, corrija dois pontos e peça que eu repita uma resposta.`;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedDay(day.number);
      setError("");
    } catch {
      setError("Não foi possível copiar. Use o tema abaixo em uma conversa por voz.");
    }
  }

  function toggleDay() {
    const next = isComplete
      ? completed.filter((number) => number !== selected)
      : [...completed, selected];
    try {
      localStorage.setItem(formationStorageKey, JSON.stringify(next));
      setCompleted(next);
      setError("");
    } catch {
      setError("O navegador não conseguiu salvar este dia.");
    }
  }

  async function openUnit(id: string) {
    setOpeningUnit(true);
    setError("");
    try {
      await onOpenUnit(id);
    } catch {
      setError("Não foi possível abrir a unidade. Tente novamente.");
    } finally {
      setOpeningUnit(false);
    }
  }

  return (
    <section className="roadmap-view" aria-labelledby="roadmap-title">
      <header className="roadmap-heading">
        <h1 id="roadmap-title">
          {isToday ? "Hoje" : `Roteiro de ${days.length} dias`}
        </h1>
        {isToday && currentDay && (
          <div className="study-today">
            <div>
              <span className="study-meta">Próxima prática · Dia {currentDay.number}</span>
              <p>{currentDay.focus}</p>
            </div>
            <Button variant="secondary" onClick={onOpenMission}>Ver plano da semana</Button>
          </div>
        )}
        {!isToday && (
          <p>
            TicketAtlas com TypeScript, Express, NestJS e React. LedgerFlow com Java e
            Spring, precedido de Java puro. Linux, HTTP e C com prática gradual.
          </p>
        )}
        <p>
          15 h técnicas por semana, com 20 min de inglês por dia à parte.
        </p>
        {!isToday && <p>{plan.coreDays} dias de núcleo + {plan.totalDays - plan.coreDays} de aprofundamento. Extensões por escolha em Competências.</p>}
        <label htmlFor="roadmap-progress">
          {completed.length} de {days.length} dias concluídos neste navegador
        </label>
        <progress id="roadmap-progress" value={completed.length} max={days.length} />
        {!isToday && (
          <div className="roadmap-current">
            {currentDay ? (
              <>
                <strong>Dia atual · {currentDay.number}</strong>
                <span>{currentDay.focus}</span>
                {selected !== currentDay.number && (
                  <Button variant="secondary" onClick={() => openDay(currentDay.number)}>
                    Voltar ao dia atual
                  </Button>
                )}
              </>
            ) : (
              <strong>Sem dias pendentes a partir do ponto de retomada</strong>
            )}
          </div>
        )}
      </header>

      {isToday && !currentDay ? (
        <p className="panel">
          Sem dias pendentes a partir do ponto de retomada. Abra Roteiro para escolher outra sessão.
        </p>
      ) : (
        <article className="panel roadmap-day">
          {!isToday && (
            <>
              <label htmlFor="roadmap-day">Ir para o dia</label>
              <select
                id="roadmap-day"
                value={selected}
                onChange={(event) => setSelected(Number(event.target.value))}
              >
                {blocks.map((group) => (
                  <optgroup key={group.title} label={group.title}>
                    {group.days.map((entry) => (
                      <option key={entry.number} value={entry.number}>
                        Dia {entry.number}
                        {completed.includes(entry.number) ? " ✓" : ""}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </>
          )}
          <div aria-live="polite">
            <p className="roadmap-block">
              {day.cycle === "advanced" ? "Ciclo avançado" : "Núcleo profissional"} · Dias {block.title}
            </p>
            <h2 ref={dayHeading} tabIndex={-1}>
              Dia {selected}
            </h2>
            <p>{technicalMinutes / 60} h técnicas + 20 min de inglês</p>
            <div className="roadmap-session-grid">
              <section className="roadmap-step">
                {isToday && (
                  <>
                    <h3>Revisão · 10 min</h3>
                    <p>
                      {selected === 1
                        ? "Explique de memória o que já sabe sobre o tema antes de abrir a unidade."
                        : `Relembre o Dia ${selected - 1}. ${days[selected - 2].focus}`}
                    </p>
                  </>
                )}
                <h3>Estudo · 20 min</h3>
                <p>{day.focus}</p>
                <ul>{day.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
              </section>
              <section className="roadmap-step">
                <h3>Prática e resumo A4 · {technicalMinutes - 30} min</h3>
                <p>{day.practice}</p>
                <p><strong>Evidência:</strong> {plan.evidenceGuide}</p>
              </section>
              <section className="roadmap-step">
                <h3>Inglês por voz · 20 min</h3>
                <p lang="en">{day.english}</p>
                <p>2 min de teoria, 15 min de conversa e 3 min de correção.</p>
                <Button variant="secondary" onClick={() => void copyEnglishPrompt()}>
                  {copiedDay === selected ? "Prompt copiado" : "Copiar prompt de inglês"}
                </Button>
              </section>
            </div>
          </div>
          <details className="roadmap-theory" key={selected}>
            <summary>
              {theory ? `Teoria e resumo A4 · ${theory.title}` : "Guia de teoria e resumo A4"}
            </summary>
            <div className="unit-read unit-markdown roadmap-theory-body">
              {theory ? (
                <ReactMarkdown components={{
                  pre({ children }) {
                    const code = Array.isArray(children) ? children[0] : children;
                    if (
                      code && typeof code === "object" && "props" in code &&
                      (code.props as { className?: string }).className === "language-mermaid"
                    ) {
                      return <details><summary>Código Mermaid do diagrama</summary><pre>{children}</pre></details>;
                    }
                    return <pre>{children}</pre>;
                  },
                }}>{theory.body}</ReactMarkdown>
              ) : (
                <>
                  <p><strong>Classificador sugerido:</strong> {binderFor(day.focus)}.</p>
                  <p>Use o assunto de “Estudo” como título. Consulte a unidade vinculada ou o material da fase. Formule uma hipótese e compare com o resultado da prática.</p>
                  <p>Na folha, explique o conceito, desenhe a relação ou o fluxo, anote onde usaria e registre um erro ou caso limite.</p>
                </>
              )}
              <p><strong>Material:</strong> {plan.materialGuide} {linkedUnits.length > 0 ? "As unidades vinculadas já possuem exercícios; escolha missões para o tempo da sessão." : "Este dia não possui unidade própria de exercícios preparada."}</p>
              <p>{plan.notebookGuide}</p>
              <p>Reserve os últimos 10 min de prática para escrever ou atualizar a folha. Identifique com tema, Dia {selected} e data. Registre a folha no índice do classificador para achar depois.</p>
            </div>
          </details>
          <div className="roadmap-footer">
            {linkedUnits.length > 0 && (
              <div className="roadmap-actions" aria-label="Unidades deste dia">
                {linkedUnits.map((unit) => (
                  <Button
                    key={unit.id}
                    variant="secondary"
                    disabled={openingUnit}
                    onClick={() => void openUnit(unit.id)}
                  >
                    Abrir {unit.id}
                  </Button>
                ))}
              </div>
            )}
            <div className="roadmap-actions">
              {!isToday && selected !== currentDay?.number && (
                <Button variant="secondary" onClick={resumeFromDay}>Retomar a partir deste dia</Button>
              )}
              {!isToday && (
                <Button
                  variant="secondary"
                  disabled={selected === 1}
                  onClick={() => setSelected(selected - 1)}
                >
                  Dia anterior
                </Button>
              )}
              <Button onClick={toggleDay}>
                {isComplete ? "Reabrir dia" : "Marcar dia concluído"}
              </Button>
              {!isToday && (
                <Button
                  variant="secondary"
                  disabled={selected === days.length}
                  onClick={() => setSelected(selected + 1)}
                >
                  Próximo dia
                </Button>
              )}
            </div>
          </div>
          {error && <p role="alert">{error}</p>}
        </article>
      )}

      {!isToday && (
        <section aria-labelledby="roadmap-blocks">
          <h2 id="roadmap-blocks">Blocos de estudo</h2>
          <div className="roadmap-blocks">
            {blocks.map((entry) => (
              <details key={entry.title}>
                <summary>
                  <span>Dias {entry.title}</span>
                  <span>
                    {entry.days.filter((item) => completed.includes(item.number)).length}/
                    {entry.days.length}
                  </span>
                </summary>
                <ul>
                  {entry.days.map((item) => (
                    <li key={item.number}>
                      <button
                        type="button"
                        aria-current={item.number === selected ? "true" : undefined}
                        onClick={() => openDay(item.number)}
                      >
                        <span>
                          Dia {item.number} · {item.focus}
                        </span>
                        {completed.includes(item.number) && <span>Concluído</span>}
                        {currentDay?.number === item.number && <span>Dia atual</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
