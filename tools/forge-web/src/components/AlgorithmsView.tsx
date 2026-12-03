import { lazy, Suspense, useEffect, useState } from "react";

import { api } from "../api";
import type { AlgorithmsData } from "../types";
import { Button } from "./ui/8bit/button";

const AlgorithmWorkbench = lazy(async () => ({
  default: (await import("./AlgorithmWorkbench")).AlgorithmWorkbench,
}));

const resultLabels = {
  new: "Ainda sem tentativa",
  attempted: "Em prática",
  helped: "Resolvido com ajuda",
  autonomous: "Resolvido com autonomia",
};

export function AlgorithmsView() {
  const [data, setData] = useState<AlgorithmsData | null>(null);
  const [selected, setSelected] = useState("");
  const [selectedDay, setSelectedDay] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const [requestId, setRequestId] = useState(() => crypto.randomUUID());

  useEffect(() => {
    let active = true;
    api
      .algorithms()
      .then((result) => {
        if (active) {
          setData(result);
          setSelected(result.currentId);
          setSelectedDay(result.currentDay ?? 60);
        }
      })
      .catch((caught: Error) => {
        if (active) setError(caught.message);
      });
    return () => {
      active = false;
    };
  }, []);

  function selectPractice(id: string) {
    setSelected(id);
    setSaved("");
    setError("");
    setRequestId(crypto.randomUUID());
  }

  function openDay(day: number) {
    if (!data || busy) return;
    setSelectedDay(day);
    selectPractice(data.calendar[day - 1].practiceId);
  }

  async function toggleSession() {
    if (!data) return;
    setBusy(true);
    setError("");
    setSaved("");
    try {
      const done = !data.completedDays.includes(selectedDay);
      const result = await api.algorithmDay(selectedDay, done);
      setData(result);
      setSaved(
        done
          ? "Sessão registrada. Você pode continuar o problema na próxima tentativa."
          : "Sessão reaberta.",
      );
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Não foi possível salvar a sessão.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    setSaved("");
    try {
      const result = await api.algorithmAttempt({
        requestId,
        practiceId: selected,
        minutes: Number(values.get("minutes")),
        result: values.get("result"),
        difficulty: values.get("difficulty"),
        notes: values.get("notes"),
        reviewDays: Number(values.get("reviewDays")),
      });
      setData(result);
      setRequestId(crypto.randomUUID());
      setSaved("Tentativa salva. Você pode continuar esta prática ou escolher outra.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível salvar.");
    } finally {
      setBusy(false);
    }
  }

  if (!data)
    return (
      <section className="panel">
        <p role="status">{error || "Carregando práticas…"}</p>
      </section>
    );
  const practice = data.practices.find((item) => item.id === selected)!;
  const history = data.attempts.filter((attempt) => attempt.practiceId === selected);
  const session = data.calendar[selectedDay - 1];
  const blocks = [...new Set(data.calendar.map((entry) => entry.block))];
  const runsLocally = !practice.source && practice.sampleInput !== undefined;

  return (
    <section className="algorithms-view">
      <header className="roadmap-heading">
        <h1>Algoritmos</h1>
        <p>
          20–30 minutos por tentativa. Continue o problema anterior ou revise uma solução
          sua.
        </p>
        <p>Comece em Java. A formação principal continua com seu próprio progresso.</p>
        <p>
          {data.practices.filter((item) => item.result === "autonomous").length} práticas
          com autonomia · {data.attempts.length} tentativas registradas
        </p>
        <p>
          {data.completedDays.length} de {data.calendar.length} sessões registradas
        </p>
        {data.currentDay ? (
          <p>Dia atual · {data.currentDay}</p>
        ) : (
          <p>
            Primeiro ciclo concluído. Refaça as dificuldades antes de escolher o próximo
            ciclo.
          </p>
        )}
      </header>
      <div className="algorithms-layout">
        <div>
          <article className="panel">
            <h2>
              Dia {selectedDay} · {session.concept}
            </h2>
            <label htmlFor="algorithm-day">Ir para a sessão</label>
            <select
              id="algorithm-day"
              value={selectedDay}
              disabled={busy}
              onChange={(event) => openDay(Number(event.target.value))}
            >
              {data.calendar.map((entry) => (
                <option key={entry.day} value={entry.day}>
                  Dia {entry.day} · {entry.concept}
                  {data.completedDays.includes(entry.day) ? " ✓" : ""}
                </option>
              ))}
            </select>
            <p>{session.objective}</p>
            <div className="roadmap-actions">
              <Button
                variant="secondary"
                disabled={busy || selectedDay === 1}
                onClick={() => openDay(selectedDay - 1)}
              >
                Dia anterior
              </Button>
              <Button disabled={busy} onClick={() => void toggleSession()}>
                {data.completedDays.includes(selectedDay)
                  ? "Reabrir sessão"
                  : "Registrar sessão concluída"}
              </Button>
              <Button
                variant="secondary"
                disabled={busy || selectedDay === data.calendar.length}
                onClick={() => openDay(selectedDay + 1)}
              >
                Próxima sessão
              </Button>
            </div>
            <p>
              Concluir uma sessão registra a prática do dia. O problema pode continuar em
              andamento. Se precisar, retome o mesmo dia ou use a próxima sessão para
              continuar.
            </p>
            {data.currentDay && data.currentDay !== selectedDay && (
              <Button
                variant="secondary"
                disabled={busy}
                onClick={() => openDay(data.currentDay!)}
              >
                Voltar ao dia atual
              </Button>
            )}
            <h2>
              {selected === session.practiceId ? "Exercício da sessão" : "Revisão livre"}
            </h2>
            <label htmlFor="algorithm-practice">Escolher exercício ou revisão</label>
            <select
              id="algorithm-practice"
              value={selected}
              disabled={busy}
              onChange={(event) => {
                selectPractice(event.target.value);
              }}
            >
              {data.practices.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
            <h3>{practice.title}</h3>
            <p>
              {practice.source ?? "Prática local"}
              {practice.difficulty && ` · ${practice.difficulty}`}
            </p>
            <p>{practice.statement}</p>
            {practice.url && (
              <p>
                <a href={practice.url} target="_blank" rel="noreferrer">
                  Abrir enunciado original
                </a>
              </p>
            )}
            {practice.contract && <p>{practice.contract}</p>}
            {practice.access && (
              <p>
                {practice.access} Verificado em {practice.verifiedOn}.
              </p>
            )}
            {practice.sampleInput !== undefined && (
              <div className="algorithms-examples">
                <div>
                  <h3>Entrada de exemplo</h3>
                  <pre>{practice.sampleInput}</pre>
                </div>
                <div>
                  <h3>Saída esperada</h3>
                  <pre>{practice.sampleOutput}</pre>
                </div>
              </div>
            )}
            <p>{practice.guidance}</p>
            <p>
              <strong>{resultLabels[practice.result]}</strong>
            </p>
            {practice.reviewOn && (
              <p>
                Revisão{" "}
                {practice.reviewOn <= data.today ? "pendente para" : "planejada para"}{" "}
                {practice.reviewOn}
              </p>
            )}
            <p>
              Compare sua previsão com o resultado e registre a ajuda usada. O painel
              guarda seu relato de resolução.
            </p>
            <details>
              <summary>Como executar em Java</summary>
              {practice.source === "LeetCode" ? (
                <p>
                  Escolha Java no editor do problema e mantenha a classe e o método
                  fornecidos. Retorne o tipo pedido. O ambiente monta os testes, sem
                  exigir um main. Para praticar no computador, crie um Main de teste
                  separado que chama seu método e compara com uma previsão própria.
                </p>
              ) : (
                <p>
                  Crie Main.java com public class Main e public static void main(String[]
                  args). Leia System.in com Scanner no começo; use System.out para a
                  saída. No terminal, rode javac Main.java e java Main, digite os valores
                  e confira a saída. No Codeforces, envie o programa completo na linguagem
                  Java disponível e evite mensagens adicionais. Consulte as restrições
                  originais.
                </p>
              )}
              <p>
                Codeforces usa rating numérico. LeetCode usa categorias como Easy. São
                escalas próprias. Enunciados públicos foram consultados, e o envio externo
                depende da sua conta e da disponibilidade da plataforma.
              </p>
            </details>
          </article>
          {runsLocally ? (
            <Suspense fallback={<p role="status">Carregando editor Java…</p>}>
              <AlgorithmWorkbench key={practice.id} practiceId={practice.id} />
            </Suspense>
          ) : null}
          <form
            key={selected}
            className="panel algorithms-form"
            onSubmit={(event) => void submit(event)}
          >
            <h2>Registrar tentativa</h2>
            <label htmlFor="algorithm-minutes">Tempo em minutos</label>
            <input
              id="algorithm-minutes"
              name="minutes"
              type="number"
              min={1}
              max={120}
              defaultValue={25}
              required
              disabled={busy}
            />
            <label htmlFor="algorithm-result">Resultado</label>
            <select
              id="algorithm-result"
              name="result"
              defaultValue="attempted"
              disabled={busy}
            >
              <option value="attempted">Ainda em prática</option>
              <option value="helped">Resolvi com ajuda</option>
              <option value="autonomous">Resolvi com autonomia</option>
            </select>
            <label htmlFor="algorithm-difficulty">Dificuldade encontrada</label>
            <textarea
              id="algorithm-difficulty"
              name="difficulty"
              maxLength={3000}
              required
              disabled={busy}
              placeholder="Ex.: ler dois valores separados por quebra de linha."
            />
            <label htmlFor="algorithm-notes">O que tentei e o próximo passo</label>
            <textarea
              id="algorithm-notes"
              name="notes"
              maxLength={3000}
              required
              disabled={busy}
              placeholder="Registre um caso testado e o que fará na próxima tentativa."
            />
            <label htmlFor="algorithm-review">Revisar</label>
            <select
              id="algorithm-review"
              name="reviewDays"
              defaultValue={2}
              disabled={busy}
            >
              <option value={0}>Sem agendamento</option>
              <option value={1}>Em 1 dia</option>
              <option value={2}>Em 2 dias</option>
              <option value={7}>Em 7 dias</option>
              <option value={14}>Em 14 dias</option>
            </select>
            <Button disabled={busy}>{busy ? "Salvando…" : "Salvar tentativa"}</Button>
            {error && <p role="alert">{error}</p>}
            {saved && <p role="status">{saved}</p>}
          </form>
        </div>
        <aside>
          <section className="panel">
            <h2>Roteiro de 60 sessões</h2>
            {blocks.map((block) => (
              <details key={block}>
                <summary>{block}</summary>
                <ol className="algorithm-calendar-list">
                  {data.calendar
                    .filter((entry) => entry.block === block)
                    .map((entry) => (
                      <li key={entry.day}>
                        <button
                          type="button"
                          disabled={busy}
                          aria-current={entry.day === selectedDay ? "step" : undefined}
                          onClick={() => openDay(entry.day)}
                        >
                          Dia {entry.day} · {entry.concept}
                          {data.completedDays.includes(entry.day) ? " ✓" : ""}
                        </button>
                      </li>
                    ))}
                </ol>
              </details>
            ))}
            <p>
              Depois do ciclo, repita as lacunas e escolha outro conjunto pequeno de
              problemas conforme sua prontidão.
            </p>
          </section>
          <section className="panel">
            <h2>Revisões programadas</h2>
            {!data.practices.some((item) => item.reviewOn) && (
              <p>Escolha a próxima revisão ao registrar uma tentativa.</p>
            )}
            {data.practices
              .filter((item) => item.reviewOn)
              .map((item) => (
                <button
                  type="button"
                  key={item.id}
                  disabled={busy}
                  onClick={() => selectPractice(item.id)}
                >
                  {item.title} · {item.reviewOn}
                  {data.dueIds.includes(item.id) ? " · pendente" : ""}
                </button>
              ))}
          </section>
          <section className="panel">
            <h2>Histórico desta prática</h2>
            {!history.length && (
              <p>
                A primeira tentativa pode terminar com uma hipótese e um próximo passo.
              </p>
            )}
            {history.map((attempt) => (
              <article key={attempt.requestId}>
                <h3>
                  {resultLabels[attempt.result]} · {attempt.minutes} min
                </h3>
                <p>{attempt.createdAt}</p>
                <p>{attempt.difficulty}</p>
                <p>{attempt.notes}</p>
                {attempt.reviewOn && <p>Revisão para {attempt.reviewOn}</p>}
              </article>
            ))}
          </section>
        </aside>
      </div>
    </section>
  );
}
