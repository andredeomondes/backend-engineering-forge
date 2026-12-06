import { useState, type FormEvent } from "react";

import plan from "../../../../docs/curriculum/formation-plan.json";
import { nextStudyDay, readBrowserFormationDays } from "../lib/roadmap-progress";
import type { StudyDomainId } from "../lib/study-domains";
import { formatStudyTime, studyWeeks } from "../lib/weekly-plan";
import type { UnitSummary } from "../types";
import { Button } from "./ui/8bit/button";

const evidenceKey = "forge-weekly-mission-evidence-v1";
type SavedEvidence = { evidence: string; nextStep: string };
type WeekRecord = SavedEvidence & { goals?: StudyDomainId[] };

function readEvidence(): Partial<Record<string, WeekRecord>> {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(evidenceKey) ?? "{}");
    if (!stored || typeof stored !== "object" || Array.isArray(stored)) return {};
    return Object.fromEntries(Object.entries(stored).filter(([, item]) =>
      item && typeof item.evidence === "string" && typeof item.nextStep === "string"));
  } catch {
    return {};
  }
}

const stackLabels: Record<UnitSummary["track"], string> = {
  javascript: "JS", typescript: "TS", sql: "SQL", java: "Java", node: "Node.js", dsa: "DSA",
};

type Props = {
  units: UnitSummary[];
  onOpenDay: (day: number) => void;
  onOpenUnit: (id: string) => Promise<void>;
  onOpenAlgorithms: () => void;
};

export function WeeklyMissionView({ units, onOpenDay, onOpenUnit, onOpenAlgorithms }: Props) {
  const [completed] = useState(() => new Set(readBrowserFormationDays()));
  const [records, setRecords] = useState(readEvidence);
  const [selected, setSelected] = useState<number>();
  const [error, setError] = useState("");
  const [opening, setOpening] = useState(false);
  const current = nextStudyDay(plan.days, completed)?.number ?? plan.days.length;
  const currentWeek = studyWeeks.findIndex((week) => week.start <= current && week.end >= current);
  const week = studyWeeks[selected ?? currentWeek];
  const record = records[week.id];
  const checked = new Set(Array.isArray(record?.goals) ? record.goals : []);
  const done = week.goals.filter((goal) => checked.has(goal.id)).length;
  const studyTime = week.goals.reduce((sum, goal) => sum + goal.minutes, 0);
  const count = week.sessions.filter((day) => completed.has(day.number)).length;
  const unitsById = new Map(units.map((unit) => [unit.id, unit]));
  const targets = week.unitTargets.flatMap((target) => {
    const unit = unitsById.get(target.id);
    return unit ? [{ ...target, unit }] : [];
  });
  const unitCounts = new Map<string, number>();
  for (const { unit } of targets) {
    const label = stackLabels[unit.track];
    unitCounts.set(label, (unitCounts.get(label) ?? 0) + 1);
  }

  function save(update: Partial<WeekRecord>) {
    const next = { ...records, [week.id]: { ...(record ?? { evidence: "", nextStep: "" }), ...update } };
    localStorage.setItem(evidenceKey, JSON.stringify(next));
    setRecords(next);
  }

  function mark(id: StudyDomainId, value: boolean) {
    setError("");
    try {
      if (value) checked.add(id);
      else checked.delete(id);
      save({ goals: [...checked] });
    } catch {
      setError("O navegador não conseguiu salvar a meta.");
    }
  }

  async function openUnit(id: string) {
    setError("");
    setOpening(true);
    try {
      await onOpenUnit(id);
    } catch {
      setError("Não foi possível abrir a unidade.");
    } finally {
      setOpening(false);
    }
  }

  return (
    <section className="roadmap-view" aria-labelledby="weekly-title">
      <header className="roadmap-heading weekly-heading">
        <h1 id="weekly-title">Plano da semana</h1>
        <p>Uma meta para cada frente. O tempo é distribuído dentro das {formatStudyTime(studyTime)} técnicas. Inglês por voz à parte.</p>
      </header>
      <section className="panel study-section weekly-overview" aria-labelledby="weekly-focus">
        <div>
          <span className="study-meta">Semana {week.number} · Dias {week.start}–{week.end}</span>
          <h2 id="weekly-focus">{week.title}</h2>
          <label className="study-meta" htmlFor="weekly-progress" aria-live="polite">{done} de {week.goals.length} metas atingidas</label>
          <progress id="weekly-progress" value={done} max={week.goals.length} />
        </div>
        <div className="weekly-picker">
          <label htmlFor="study-week">Semana do roteiro</label>
          <select id="study-week" value={week.number} onChange={(event) => {
            setSelected(Number(event.target.value) - 1);
            setError("");
          }}>
            {studyWeeks.map((item) => (
              <option key={item.id} value={item.number}>Semana {item.number} · {item.title}</option>
            ))}
          </select>
          {week.number !== currentWeek + 1 && (
            <Button variant="ghost" onClick={() => { setSelected(undefined); setError(""); }}>Voltar à semana atual</Button>
          )}
        </div>
      </section>
      {error && <p role="alert">{error}</p>}
      <section className="panel study-section" aria-labelledby="weekly-goals">
        <h2 id="weekly-goals">Metas por frente</h2>
        <ol className="weekly-goals">
          {week.goals.map(({ id, icon: Icon, title, goal, minutes, day }) => (
            <li key={id} className="weekly-goal">
              <h3><Icon size={18} aria-hidden="true" />{title}</h3>
              <div>
                <p>{goal}</p>
                {id === "dsa" || day ? (
                  <button className="study-inline-link" type="button"
                    onClick={() => id === "dsa" ? onOpenAlgorithms() : day && onOpenDay(day)}>
                    {id === "dsa" ? "Abrir prática de DSA" : `Ver Dia ${day}`}
                  </button>
                ) : null}
              </div>
              <span className="study-meta weekly-time">{formatStudyTime(minutes)}</span>
              <label className="weekly-check">
                <input type="checkbox" checked={checked.has(id)} onChange={(event) => mark(id, event.target.checked)} />
                <span>Meta atingida<span className="sr-only"> em {title}</span></span>
              </label>
            </li>
          ))}
        </ol>
      </section>
      {targets.length > 0 && <section className="panel study-section" aria-labelledby="weekly-units">
        <div>
          <h2 id="weekly-units">Rotação de unidades</h2>
          <p>{[...unitCounts].map(([stack, count]) => `${count} ${stack}`).join(" · ")}</p>
          <p className="study-meta">Faça a prática indicada em cada unidade. Você pode continuar as demais missões depois.</p>
        </div>
        <ul className="study-list">
          {targets.map(({ unit, task }) => (
            <li key={unit.id}>
              <button type="button" disabled={opening} onClick={() => void openUnit(unit.id)}>
                <span className="study-meta">{unit.id}</span>
                <span>{task || unit.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>}
      <details className="panel study-section">
        <summary>Sessões do roteiro · {count} de {week.sessions.length} marcadas</summary>
        <ol className="study-list">
          {week.sessions.map((day) => <li key={day.id}>
            <button type="button" onClick={() => onOpenDay(day.number)}>
              <span className="study-meta">Dia {day.number}{completed.has(day.number) ? " · Marcado" : ""}</span>
              <span>{day.focus}</span>
            </button>
          </li>)}
        </ol>
      </details>
      <section className="panel study-section" aria-labelledby="weekly-review">
        <h2 id="weekly-review">Revisão da semana</h2>
        <EvidenceForm key={week.id} saved={record?.evidence ? record : undefined} onSave={save} />
      </section>
    </section>
  );
}

function EvidenceForm({ saved, onSave }: { saved?: SavedEvidence; onSave: (record: SavedEvidence) => void }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const evidence = String(values.get("evidence") ?? "").trim();
    const nextStep = String(values.get("nextStep") ?? "").trim();
    setError("");
    setMessage("");
    if (!evidence) {
      setError("Descreva o que você observou na prática.");
      return;
    }
    try {
      onSave({ evidence, nextStep });
      setMessage("Evidência salva neste navegador.");
    } catch {
      setError("O navegador não conseguiu salvar a evidência. Seu texto continua no formulário.");
    }
  }

  return (
    <form className="study-evidence" onSubmit={submit}>
      <label>
        Evidência da entrega
        <textarea name="evidence" defaultValue={saved?.evidence} required maxLength={3000}
          placeholder="Resultado, comando, teste, diagrama ou link" />
      </label>
      <label>
        Próximo passo
        <input name="nextStep" defaultValue={saved?.nextStep} maxLength={400} placeholder="O que vale retomar ou investigar?" />
      </label>
      <Button type="submit">{saved ? "Atualizar evidência" : "Salvar evidência"}</Button>
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
