import { BookOpen, Code2, FolderKanban } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "../../api";
import { nextDsaDay } from "../../lib/dsa-practice";
import type { AgentLevel, AlgorithmsData, DashboardData, Review, TrailData } from "../../types";

/**
 * Hoje: as duas frentes em paralelo, com os mesmos dados da Trilha e do Explorador.
 * Etapa atual, revisões do dia (no máximo 3), horas da semana e DSA em C++.
 */
export function TodayOverview({ data, onOpen }: { data: DashboardData; onOpen: (path: string) => void }) {
  const [trail, setTrail] = useState<TrailData>();
  const [algorithms, setAlgorithms] = useState<AlgorithmsData>();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [level, setLevel] = useState<AgentLevel>();
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api.trail().then((value) => { if (active) setTrail(value); }).catch(() => {});
    api.algorithms().then((value) => { if (active) setAlgorithms(value); }).catch(() => {});
    api.reviews().then((value) => { if (active) setReviews(value); }).catch(() => {});
    api.agentLevel().then((value) => { if (active) setLevel(value); }).catch(() => {});
    return () => { active = false; };
  }, []);

  const sheet = trail?.sheet;
  const phase = trail?.nodes.find((node) => node.kind === "phase" && node.phase === sheet?.currentPhase);
  const day = algorithms ? nextDsaDay(algorithms) : null;
  const session = day ? algorithms?.calendar[day - 1] : undefined;
  const practice = session && algorithms?.practices.find((entry) => entry.id === session.practiceId);
  const pattern = algorithms?.essentials.patterns.find((entry) => day !== null && entry.days.includes(day));
  const plateia = data.projects.find((entry) => entry.id.includes("plateia"));
  const today = reviews.filter((review) => review.today);
  const backlog = reviews.filter((review) => review.due).length - today.length;
  const delivered = (slug?: string) => Boolean(slug && data.projects.some((entry) => entry.completed && entry.id.endsWith(`-${slug}`)));
  const delivery = phase?.items.find((item) => !item.done && !item.optional && item.kind === "topic" && !delivered(item.project));
  const minutes = data.stats.weekMinutes ?? 0;
  const week = `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ""}`;
  const fail = (reason: Error) => setError(reason.message);
  const levelUp = () => {
    if (level?.next) void api.setAgentLevel(`L${Number(level.id.slice(1)) + 1}`).then(setLevel).catch(fail);
  };
  const tsDone = data.units.find((unit) => unit.id === "ts-09")?.status === "completed";

  return (
    <div className="desktop-today-grid">
      <button type="button" className="desktop-today" onClick={() => onOpen(`/unidade/${data.currentUnit.id}`)}>
        <small>{sheet?.level.name ?? "carregando…"}</small>
        <strong>{data.currentUnit.title}</strong>
        <em className="desktop-today-meta">
          {phase ? `${phase.shortTitle ?? phase.title} · ${phase.items.filter((item) => item.done).length}/${phase.items.length} · ` : ""}
          {sheet ? `trilha ${sheet.xpPercent}%` : ""}
          {delivery ? ` · entrega: ${delivery.label}` : ""}
        </em>
        <span><BookOpen size={16} /> Continuar</span>
      </button>

      <button type="button" className="desktop-today" onClick={() => onOpen(day ? `/algoritmos/${day}/1` : "/algoritmos")}>
        <small>DSA em C++</small>
        <strong>{practice ? practice.title : "carregando…"}</strong>
        <em className="desktop-today-meta">
          {algorithms ? `${algorithms.essentials.done} de ${algorithms.essentials.total} essenciais` : ""}
          {pattern ? ` · ${pattern.title}` : ""}
        </em>
        <span><Code2 size={16} /> Praticar · cerca de 1 h por semana</span>
      </button>

      {plateia && <button type="button" className="desktop-today" onClick={() => onOpen("/projetos/plateia")}>
        <small>Projeto final</small>
        <strong>{plateia.title}</strong>
        <em className="desktop-today-meta">
          {plateia.completed ? "Entregue" : tsDone ? "Em andamento" : "Começa pelo escopo, no Bloco 1"}
        </em>
        <span><FolderKanban size={16} /> Ver marcos</span>
      </button>}

      <section className="desktop-today">
        <small>Semana · segunda a domingo</small>
        <strong>{week} de estudo</strong>
        <em className="desktop-today-meta">Tempo registrado no cronômetro · base de 5 h</em>
      </section>

      <section className="desktop-today">
        <small>Revisões de hoje</small>
        <strong>{today.length ? `${today.length} para hoje` : "Nada para hoje"}</strong>
        <em className="desktop-today-meta">{today.length ? "Relembre sem consultar e marque a confiança, de 1 a 5." : ""}{backlog > 0 ? ` ${backlog} guardadas para os próximos dias.` : ""}</em>
        {today.map((review) => (
          <div key={review.id} className="desktop-today-review">
            <button type="button" onClick={() => onOpen(`/unidade/${review.unitId}`)}>{review.unitTitle}</button>
            <span role="group" aria-label={`Confiança em ${review.unitTitle}, de 1 a 5`}>
              {[1, 2, 3, 4, 5].map((value) => (
                <button key={value} type="button" aria-label={`Confiança ${value}`}
                  onClick={() => void api.finishReview(review.id, value).then(setReviews).catch(fail)}>{value}</button>
              ))}
            </span>
          </div>
        ))}
      </section>

      {level && <section className="desktop-today">
        <small>Agentes de código · {level.id}</small>
        <strong>Liberado: {level.unlocks}</strong>
        <em className="desktop-today-meta">{level.next ? `Próximo: ${level.next}` : "Último nível."}</em>
        {level.next && <button type="button" className="desktop-today-action" onClick={levelUp}>Cumpri este critério</button>}
        {level.id !== "L0" && <button type="button" className="desktop-today-action"
          onClick={() => void api.setAgentLevel(`L${Number(level.id.slice(1)) - 1}`).then(setLevel).catch(fail)}>Voltar um nível</button>}
      </section>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
