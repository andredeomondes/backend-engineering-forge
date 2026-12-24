import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { sceneAt, scenes } from "../lib/lesson-scenes";
import "../styles/motion.css";

const width = (node: { w?: number }) => node.w ?? 120;

/** Animação de aula, passo a passo. Começa parada: quem estuda controla o ritmo. */
export function LessonScene({ id }: { id: string }) {
  const scene = scenes[id];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = scene ? scene.steps.length - 1 : 0;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 >= last) setPlaying(false);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  if (!scene) return <pre>{id}</pre>;
  const { at, say, on, bad, text } = sceneAt(scene, step);
  const node = (key: string) => scene.nodes.find((entry) => entry.id === key)!;
  const go = (next: number) => { setPlaying(false); setStep(Math.max(0, Math.min(last, next))); };
  const play = () => {
    if (step === last) setStep(0);
    setPlaying(!playing);
  };

  return (
    <figure className="scene" aria-label={`Animação: ${scene.title}`}>
      <figcaption>{scene.title}</figcaption>
      <svg viewBox="0 0 720 340" role="img" aria-label={text}>
        {scene.edges.map(([from, to]) => (
          <line key={`${from}-${to}`} className="scene-edge" data-on={on.has(from) && on.has(to) ? "" : undefined}
            x1={node(from).x} y1={node(from).y} x2={node(to).x} y2={node(to).y} />
        ))}
        {scene.nodes.map((entry) => {
          const state = bad.has(entry.id) ? "bad" : on.has(entry.id) ? "on" : "off";
          const sub = say[entry.id] ?? entry.sub;
          return entry.dot ? (
            <g key={entry.id} className="scene-node" data-state={state}>
              <circle cx={entry.x} cy={entry.y} r={9} />
              <text x={entry.x} y={entry.y + 26}>{entry.label}</text>
            </g>
          ) : (
            <g key={entry.id} className="scene-node" data-state={state}>
              <rect x={entry.x - width(entry) / 2} y={entry.y - 30} width={width(entry)} height={60} rx={10} />
              <text x={entry.x} y={entry.y + (sub ? -3 : 5)}>{entry.label}</text>
              {sub && <text className="scene-sub" x={entry.x} y={entry.y + 17}>{sub}</text>}
            </g>
          );
        })}
        {scene.tokens.map((token) => {
          const place = at[token.id];
          const together = scene.tokens.filter((other) => at[other.id] === place);
          const shift = (together.indexOf(token) - (together.length - 1) / 2) * 24;
          const target = place ? node(place) : null;
          const w = token.label.length * 7.4 + 22;
          return (
            <g key={token.id} className="scene-token" data-gone={target ? undefined : ""}
              style={target ? { transform: `translate(${target.x}px, ${target.y - 44 - (together.length - 1) * 12 + shift}px)` } : undefined}>
              <rect x={-w / 2} y={-11} width={w} height={22} rx={11} />
              <text y={4}>{token.label}</text>
            </g>
          );
        })}
      </svg>
      <p className="scene-text" aria-live="polite">{text}</p>
      <div className="scene-controls">
        <button type="button" onClick={play}>{playing ? <Pause size={16} /> : <Play size={16} />}{playing ? "Pausar" : "Tocar"}</button>
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0}><ChevronLeft size={16} />Voltar</button>
        <button type="button" onClick={() => go(step + 1)} disabled={step === last}>Próximo<ChevronRight size={16} /></button>
        <button type="button" onClick={() => go(0)} disabled={step === 0} aria-label="Recomeçar"><RotateCcw size={16} /></button>
        <span>{step + 1} de {scene.steps.length}</span>
      </div>
    </figure>
  );
}
