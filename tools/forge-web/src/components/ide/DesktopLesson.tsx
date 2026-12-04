import { BookOpen, ChevronLeft, ChevronRight, ClipboardList, Code2, FileText, Play } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";

import type { UnitDetail, UnitSummary } from "../../types";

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
] as const;

export function DesktopLesson({ unit, units, onOpen, busy, onRun }: {
  unit: UnitDetail;
  units: UnitSummary[];
  onOpen: (path: string) => void;
  busy: boolean;
  onRun: () => void;
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]["name"]>("Teoria");
  const [badge, track] = tracks[unit.track];
  const trackUnits = units.filter((entry) => entry.track === unit.track);
  const index = trackUnits.findIndex((entry) => entry.id === unit.id);
  const adjacent = [trackUnits[index - 1], trackUnits[index + 1]];
  const markdown = unit.markdown.replace(/^# .*\r?\n+/, "");
  const examples = [...markdown.matchAll(/^([ \t]*)(`{3,}|~{3,})[^\r\n]*\r?\n[\s\S]*?^\1\2[ \t]*\r?$/gm)]
    .map(([block, indent]) => block.split(/\r?\n/).map((line) =>
      line.startsWith(indent) ? line.slice(indent.length) : line,
    ).join("\n"))
    .join("\n\n");
  const openUnit = (id: string) => onOpen(`/unidade/${id}`);

  return <article className="desktop-lesson">
    <div className="desktop-crumbs"><button type="button" onClick={() => onOpen("/trilha")}>Trilha</button>
      <ChevronRight size={14} /> <span>{track}</span> <ChevronRight size={14} /> <span>{unit.title}</span>
    </div>
    <header className="desktop-lesson-header">
      <div className={`desktop-language desktop-language--${unit.track}`}>{badge}</div>
      <div><h1>{unit.title}</h1><p>{track}</p></div>
      <div className="desktop-lesson-nav">
        {index >= 0 && <span>Unidade {index + 1} de {trackUnits.length}</span>}
        <button type="button" aria-label="Unidade anterior" disabled={!adjacent[0]}
          onClick={() => adjacent[0] && openUnit(adjacent[0].id)}><ChevronLeft size={18} /></button>
        <button type="button" aria-label="Próxima unidade" disabled={!adjacent[1]}
          onClick={() => adjacent[1] && openUnit(adjacent[1].id)}><ChevronRight size={18} /></button>
      </div>
    </header>
    <div className="desktop-lesson-tabs" role="tablist" aria-label="Conteúdo da unidade">
      {tabs.map(({ name, icon: Icon }) => <button key={name} type="button" role="tab" aria-selected={tab === name}
        onClick={() => setTab(name)}><Icon size={17} /> {name}</button>)}
    </div>
    <div className="desktop-lesson-content" role="tabpanel" aria-label={tab}>
      {tab === "Teoria" && <Markdown>{markdown}</Markdown>}
      {tab === "Exemplos" && (examples ? <Markdown>{examples}</Markdown> : <p>Esta unidade não tem exemplos de código separados.</p>)}
      {tab === "Exercícios" && <>
        <button type="button" className="desktop-primary" disabled={busy} onClick={onRun}><Play size={16} /> Rodar testes da unidade</button>
        <ul className="desktop-missions">
          {unit.missions.map((mission) => <li key={mission.id}><button type="button"
            onClick={() => onOpen(`/unidade/${unit.id}/${mission.id}`)}><ChevronRight size={15} /> {mission.name}
            {(mission.status === "passed" || mission.status === "manual") && <span>Concluída</span>}
          </button></li>)}
        </ul>
      </>}
      {tab === "Notas" && (unit.progress.reflection
        ? <Markdown>{unit.progress.reflection}</Markdown>
        : <p>Registre sua reflexão no terminal com <code>reflect &lt;1–5&gt; &lt;reflexão&gt;</code>.</p>)}
    </div>
  </article>;
}
