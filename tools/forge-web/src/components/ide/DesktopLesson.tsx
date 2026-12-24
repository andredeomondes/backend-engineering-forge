import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Code2,
  FileText,
  BookMarked,
  Network,
  NotebookPen,
  Play,
} from "lucide-react";
import { useState } from "react";

import type { UnitDetail, UnitSummary } from "../../types";
import { Readings } from "../Readings";
import { StudyNote } from "../TheoryReader";
import { RichMarkdown } from "../RichMarkdown";
import { TechIcon, techFor } from "../TechIcon";

const tracks = {
  javascript: ["JS", "JavaScript"],
  typescript: ["TS", "TypeScript"],
  node: ["JS", "Node.js"],
  sql: ["SQL", "SQL"],
  java: ["JV", "Java"],
  dsa: ["DSA", "Algoritmos"],
};

const tabs = [
  { name: "Teoria", icon: BookOpen },
  { name: "Exemplos", icon: Code2 },
  { name: "Exercícios", icon: ClipboardList },
  { name: "Notas", icon: FileText },
  { name: "Livros", icon: BookMarked },
  { name: "Resumo", icon: NotebookPen },
  { name: "Mapa", icon: Network },
] as const;

export function DesktopLesson({
  unit,
  units,
  onOpen,
  busy,
  onRun,
  startAtExercises,
  onReflect,
}: {
  unit: UnitDetail;
  units: UnitSummary[];
  onOpen: (path: string) => void;
  busy: boolean;
  onRun: () => void;
  startAtExercises: boolean;
  onReflect: (confidence: number, text: string) => Promise<unknown>;
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]["name"]>(
    startAtExercises ? "Exercícios" : "Teoria",
  );
  const [reflection, setReflection] = useState(unit.progress.reflection);
  const [confidence, setConfidence] = useState(unit.progress.confidence ?? 3);
  const [saving, setSaving] = useState(false);
  const [noteFeedback, setNoteFeedback] = useState("");
  const [badge, track] = tracks[unit.track];
  const trackUnits = units.filter((entry) => entry.track === unit.track);
  const index = trackUnits.findIndex((entry) => entry.id === unit.id);
  const adjacent = [trackUnits[index - 1], trackUnits[index + 1]];
  const markdown = unit.markdown.replace(/^# .*\r?\n+/, "");
  const examples = [
    ...markdown.matchAll(/^([ \t]*)(`{3,}|~{3,})[^\r\n]*\r?\n[\s\S]*?^\1\2[ \t]*\r?$/gm),
  ]
    .map(([block, indent]) =>
      block
        .split(/\r?\n/)
        .map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line))
        .join("\n"),
    )
    .join("\n\n");
  const openUnit = (id: string) => onOpen(`/unidade/${id}`);

  return (
    <article className="desktop-lesson" key={unit.id}>
      <div className="desktop-crumbs">
        <button type="button" onClick={() => onOpen("/trilha")}>
          Trilha
        </button>
        <ChevronRight size={14} /> <span>{track}</span> <ChevronRight size={14} />{" "}
        <span>{unit.title}</span>
      </div>
      <header className="desktop-lesson-header">
        <div className={`desktop-language desktop-language--${unit.track}`}>
          {techFor(unit.track) ? (
            <TechIcon name={techFor(unit.track)} size={26} mono />
          ) : (
            badge
          )}
        </div>
        <div>
          <h1>{unit.title}</h1>
          <p>{track}</p>
        </div>
        <div className="desktop-lesson-nav">
          {index >= 0 && (
            <span>
              Unidade {index + 1} de {trackUnits.length}
            </span>
          )}
          <button
            type="button"
            aria-label="Unidade anterior"
            disabled={!adjacent[0]}
            onClick={() => adjacent[0] && openUnit(adjacent[0].id)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Próxima unidade"
            disabled={!adjacent[1]}
            onClick={() => adjacent[1] && openUnit(adjacent[1].id)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </header>
      <div
        className="desktop-lesson-tabs"
        role="tablist"
        aria-label="Conteúdo da unidade"
        onKeyDown={(event) => {
          const offset =
            event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
          if (!offset) return;
          event.preventDefault();
          const next =
            (tabs.findIndex(({ name }) => name === tab) + offset + tabs.length) %
            tabs.length;
          setTab(tabs[next].name);
          event.currentTarget.querySelectorAll("button")[next]?.focus();
        }}
      >
        {tabs.map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            role="tab"
            aria-selected={tab === name}
            id={`study-tab-${name}`}
            aria-controls="study-tab-content"
            tabIndex={tab === name ? 0 : -1}
            onClick={() => setTab(name)}
          >
            <Icon size={17} /> {name}
          </button>
        ))}
      </div>
      <div
        className={`desktop-lesson-content${tab === "Resumo" || tab === "Mapa" || tab === "Livros" ? " is-wide" : ""}`}
        role="tabpanel"
        id="study-tab-content"
        aria-labelledby={`study-tab-${tab}`}
      >
        {tab === "Teoria" && <RichMarkdown>{markdown}</RichMarkdown>}
        {tab === "Exemplos" &&
          (examples ? (
            <RichMarkdown>{examples}</RichMarkdown>
          ) : (
            <p>Esta unidade não tem exemplos de código separados.</p>
          ))}
        {tab === "Exercícios" && (
          <>
            <ul className="desktop-missions">
              {unit.missions.map((mission) => (
                <li key={mission.id}>
                  <button
                    type="button"
                    onClick={() =>
                      onOpen(`/unidade/${unit.track}/${unit.id}/${mission.id}`)
                    }
                  >
                    <Code2 size={16} /> {mission.name}
                    {(mission.status === "passed" || mission.status === "manual") && (
                      <span>Concluída</span>
                    )}
                    <ChevronRight size={15} />
                  </button>
                </li>
              ))}
            </ul>
            {!unit.missionTestable && (
              <button
                type="button"
                className="desktop-primary"
                disabled={busy}
                onClick={onRun}
              >
                <Play size={16} /> Rodar testes da unidade
              </button>
            )}
          </>
        )}
        {tab === "Livros" && <Readings key={unit.id} id={unit.id} track={unit.track} />}
        {tab === "Resumo" && <StudyNote key={unit.id} itemId={unit.id} kind="resumo" />}
        {tab === "Mapa" && <StudyNote key={unit.id} itemId={unit.id} kind="mapa" />}
        {tab === "Notas" && (
          <form
            className="desktop-note-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSaving(true);
              void onReflect(confidence, reflection.trim())
                .then((message) => setNoteFeedback(String(message ?? "Reflexão salva.")))
                .catch((error: Error) => setNoteFeedback(error.message))
                .finally(() => setSaving(false));
            }}
          >
            <label>
              Reflexão
              <textarea
                rows={5}
                required
                value={reflection}
                onChange={(event) => setReflection(event.target.value)}
              />
            </label>
            <label>
              Confiança
              <select
                value={confidence}
                onChange={(event) => setConfidence(Number(event.target.value))}
              >
                {[1, 2, 3, 4, 5].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="desktop-primary"
              disabled={saving || !reflection.trim()}
            >
              Salvar reflexão
            </button>
            {noteFeedback && <p role="status">{noteFeedback}</p>}
          </form>
        )}
      </div>
    </article>
  );
}
