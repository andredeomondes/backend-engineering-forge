import { BookOpen, Code2, FolderKanban } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "../../api";
import type { AlgorithmsData, DashboardData, TrailData } from "../../types";

/**
 * Hoje: as duas frentes em paralelo, com os mesmos dados da Trilha e do Explorador.
 * Principal (LV1: JavaScript → TypeScript → TicketAtlas) e DSA em C++.
 */
export function TodayOverview({ data, onOpen }: { data: DashboardData; onOpen: (path: string) => void }) {
  const [trail, setTrail] = useState<TrailData>();
  const [algorithms, setAlgorithms] = useState<AlgorithmsData>();

  useEffect(() => {
    let active = true;
    api.trail().then((value) => { if (active) setTrail(value); }).catch(() => {});
    api.algorithms().then((value) => { if (active) setAlgorithms(value); }).catch(() => {});
    return () => { active = false; };
  }, []);

  const sheet = trail?.sheet;
  const phase = trail?.nodes.find((node) => node.kind === "phase" && node.phase === sheet?.currentPhase);
  const day = algorithms?.currentDay ?? null;
  const session = day ? algorithms?.calendar[day - 1] : undefined;
  const practice = session && algorithms?.practices.find((entry) => entry.id === session.practiceId);
  const ticketAtlas = data.projects.find((entry) => entry.id.includes("ticketatlas"));
  const tsDone = data.units.find((unit) => unit.id === "ts-09")?.status === "completed";

  return (
    <div className="desktop-today-grid">
      <button type="button" className="desktop-today" onClick={() => onOpen(`/unidade/${data.currentUnit.id}`)}>
        <small>Trilha principal · {sheet?.level.name ?? "carregando…"}</small>
        <strong>{data.currentUnit.title}</strong>
        <em className="desktop-today-meta">
          {phase ? `${phase.shortTitle ?? phase.title} · ${phase.items.filter((item) => item.done).length}/${phase.items.length} · ` : ""}
          {sheet ? `trilha ${sheet.xpPercent}%` : ""}
        </em>
        <span><BookOpen size={16} /> Continuar</span>
      </button>

      <button type="button" className="desktop-today" onClick={() => onOpen(day ? `/algoritmos/${day}` : "/algoritmos")}>
        <small>Trilha paralela · DSA em C++</small>
        <strong>{practice ? practice.title : day ? `Sessão ${day}` : "Trilha concluída"}</strong>
        <em className="desktop-today-meta">
          {day && algorithms ? `Sessão ${day} de ${algorithms.calendar.length}` : ""}
          {session ? ` · ${session.stage}` : ""}
          {sheet?.dsa.sessionsDone !== undefined ? ` · ${sheet.dsa.percent}%` : ""}
        </em>
        <span><Code2 size={16} /> Praticar · 2 sessões por dia</span>
      </button>

      {ticketAtlas && <button type="button" className="desktop-today" onClick={() => onOpen("/projetos/ticketatlas")}>
        <small>Projeto da trilha</small>
        <strong>{ticketAtlas.title}</strong>
        <em className="desktop-today-meta">
          {ticketAtlas.completed ? "Entregue" : tsDone ? "Em andamento" : "Começa depois de JavaScript e TypeScript (ts-09)"}
        </em>
        <span><FolderKanban size={16} /> Ver marcos</span>
      </button>}
    </div>
  );
}
