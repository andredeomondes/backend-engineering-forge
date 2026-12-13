import { Check, ChevronLeft, ChevronRight, CircleHelp, FileCode, Lightbulb, Play, Save } from "lucide-react";
import { useState, type ReactNode } from "react";
import Markdown from "react-markdown";

import { ExerciseTabs } from "./ExerciseTabs";
import { MissionAIPolicy } from "../unit/MissionCard";

import type { Exercise, UnitDetail } from "../../types";

const labels = { todo: "Pendente", failing: "Teste com falha", passed: "Testes passaram", manual: "Concluído" };

function hintForExercise(content: string, id: string) {
  const items = content.split(/(?=^[-*] (?:Para )?`[^`]+`:)/gm);
  if (items.length === 1) return content;
  return items.find((item) => item.startsWith(`- Para \`${id}\`:`) || item.startsWith(`- \`${id}\`:`)
    || item.startsWith(`* Para \`${id}\`:`) || item.startsWith(`* \`${id}\`:`))?.replace(/^[-*] (?:Para )?`[^`]+`:\s*/, "").trim();
}

type Props = {
  unit: UnitDetail;
  exercise: Exercise;
  onOpen: (path: string) => void;
  onHint: (level: number) => Promise<unknown>;
  onCheck: () => void;
  onRun: () => void;
  onSave: () => void;
  editor?: ReactNode;
  filename?: string;
  loading: boolean;
  busy: boolean;
  message?: string;
  sourceError?: string;
};

export function DesktopExercise({ unit, exercise, onOpen, onHint, onCheck, onRun, onSave, editor, filename, loading, busy, message, sourceError }: Props) {
  const [hintLevel, setHintLevel] = useState(0);
  const [hintBusy, setHintBusy] = useState(false);
  const [hintError, setHintError] = useState("");
  const position = unit.exercises.findIndex((entry) => entry.id === exercise.id);
  const mission = unit.missions.find((entry) => entry.id === exercise.id);
  const status = mission?.status ?? "todo";
  const hints = unit.hints.flatMap((hint) => {
    const content = hintForExercise(hint.content, exercise.id);
    return content ? [{ ...hint, content }] : [];
  });
  const shownHint = hints.find((hint) => hint.level === hintLevel && hint.revealed);
  const nextHint = hints.find((hint) => hint.level > hintLevel);
  const unitPath = `/unidade/${unit.track}/${unit.id}`;
  const move = (offset: number) => {
    const target = unit.exercises[position + offset];
    if (target) onOpen(`${unitPath}/${target.id}`);
  };

  async function showHint() {
    if (!nextHint) {
      setHintLevel(0);
      return;
    }
    setHintBusy(true);
    setHintError("");
    try {
      if (!nextHint.revealed) await onHint(nextHint.level);
      setHintLevel(nextHint.level);
    } catch (error) {
      setHintError(error instanceof Error ? error.message : "Não foi possível abrir a dica.");
    } finally {
      setHintBusy(false);
    }
  }

  return <article className="desktop-exercise">
    <div className="desktop-crumbs">
      <button type="button" onClick={() => onOpen(unitPath)}><ChevronLeft size={15} /> {unit.title}</button>
      <ChevronRight size={14} /><span>Exercício {position + 1} de {unit.exercises.length}</span>
    </div>
    <header className="desktop-exercise-header">
      <div>
        <h1>{exercise.name}</h1>
        <span className={`desktop-mission-status is-${status}`}>{labels[status]}</span>
      </div>
      <div className="desktop-lesson-nav">
        <button type="button" aria-label="Exercício anterior" disabled={busy || position <= 0} onClick={() => move(-1)}><ChevronLeft size={17} /></button>
        <button type="button" aria-label="Próximo exercício" disabled={busy || position >= unit.exercises.length - 1} onClick={() => move(1)}><ChevronRight size={17} /></button>
      </div>
    </header>
    <div className="desktop-exercise-layout">
      <section className="desktop-brief desktop-lesson-content" aria-labelledby="desktop-exercise-statement">
        <h2 id="desktop-exercise-statement">Enunciado</h2>
        <Markdown>{exercise.detail?.objective || exercise.summary}</Markdown>
        {exercise.detail?.rules.length ? <ul>{exercise.detail.rules.map((rule) => <li key={rule}><Markdown>{rule}</Markdown></li>)}</ul> : null}
        {exercise.detail?.example && <dl className="desktop-exercise-example">
          <div><dt>Entrada</dt><dd><pre>{exercise.detail.example.input}</pre></dd></div>
          <div><dt>Saída esperada</dt><dd><pre>{exercise.detail.example.output}</pre></dd></div>
        </dl>}
        <MissionAIPolicy practice={exercise.detail?.aiPractice} />
        <div className="desktop-exercise-actions">
          {hints.length > 0 && <button type="button" className="desktop-secondary" aria-expanded={Boolean(shownHint)} disabled={hintBusy || busy} onClick={() => void showHint()}>
            <Lightbulb size={16} />{!hintLevel ? "Ver dica" : nextHint ? "Próxima dica" : "Ocultar dica"}
          </button>}
          {status !== "passed" && status !== "manual" && <button type="button" className="desktop-secondary" disabled={busy} onClick={onCheck}><Check size={16} /> Marcar concluído</button>}
        </div>
        {hintError && <p role="alert">{hintError}</p>}
        {shownHint && <aside className="desktop-exercise-hint" aria-label={`Dica ${hintLevel}`}>
          <h3><CircleHelp size={16} /> Dica {hintLevel}</h3>
          <Markdown>{shownHint.content}</Markdown>
        </aside>}
      </section>
      <ExerciseTabs exercise={unit.id + "/" + exercise.id}>
      <section className="desktop-codeglass" aria-label="Editor do exercício">
        <header>
          <span><FileCode size={16} /> {filename ?? "Código"}</span>
          <div className="desktop-exercise-actions">
            {filename && <button type="button" className="desktop-secondary" disabled={busy} onClick={onSave}><Save size={15} /> Salvar</button>}
            {unit.missionTestable && <button type="button" className="desktop-primary" disabled={loading || busy} onClick={onRun}><Play size={15} /> {busy ? "Executando…" : "Rodar teste"}</button>}
          </div>
        </header>
        {loading ? <p role="status">Carregando código…</p> : editor || <p>{sourceError ?? "Esta unidade SQL usa um arquivo compartilhado e uma suíte única."}
          {!sourceError && <button type="button" className="desktop-secondary" onClick={() => onOpen(unitPath)}>Abrir unidade</button>}</p>}
        {message && <section className="desktop-exercise-output" aria-label="Resultado do exercício" role="status"><h2>Resultado</h2><pre>{message}</pre></section>}
      </section>
      </ExerciseTabs>
    </div>
  </article>;
}
