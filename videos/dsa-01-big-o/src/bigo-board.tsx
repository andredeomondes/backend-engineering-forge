// Um único quadro negro. A câmera passeia por ele; o que foi desenhado continua lá.
import React from "react";
import {AbsoluteFill, Easing, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Audio} from "@remotion/media";
import roteiro from "./roteiro.json";
import timing from "./timing.json";

const W = "#eef0e6", Y = "#ffe27a", R = "#ff9a8f", G = "#a9e5a4", B = "#9fd3f5", DIM = "#aab5a8";
const FPS = 24;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ease = Easing.inOut(Easing.cubic);
const ramp = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], {...clamp, easing: ease});

// ---------- giz ----------
type Pt = [number, number];
export const BoilContext = React.createContext(0);

function wobble(points: Pt[], seed: string, amp: number) {
  let d = "";
  points.forEach(([x, y], i) => {
    if (i === 0) {
      d += `M${x + (random(seed + "a") - 0.5) * amp} ${y + (random(seed + "b") - 0.5) * amp}`;
      return;
    }
    const [px, py] = points[i - 1];
    const steps = Math.max(1, Math.round(Math.hypot(x - px, y - py) / 38));
    for (let s = 1; s <= steps; s++) {
      const k = s / steps;
      d += ` L${(px + (x - px) * k + (random(`${seed}x${i}.${s}`) - 0.5) * amp).toFixed(1)} ${(py + (y - py) * k + (random(`${seed}y${i}.${s}`) - 0.5) * amp).toFixed(1)}`;
    }
  });
  return d;
}

export function Chalk({pts, p, c = W, w = 5, amp = 3.4}: {pts: Pt[]; p: number; c?: string; w?: number; amp?: number}) {
  const boil = React.useContext(BoilContext);
  if (p <= 0) return null;
  const key = `${pts[0][0]},${pts[0][1]},${pts.length},${pts[pts.length - 1][0]},${pts[pts.length - 1][1]}`;
  const dash = {pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - Math.min(1, p)};
  return <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">
    <path d={wobble(pts, key + boil, amp)} strokeWidth={w} opacity={0.92} {...dash}/>
    <path d={wobble(pts, key + "g" + boil, amp * 1.8)} strokeWidth={w * 0.4} opacity={0.4} {...dash}/>
  </g>;
}

export const box = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y - 2], [x + w + 2, y + h], [x - 1, y + h + 2], [x + 1, y - 8]];
export const ring = (cx: number, cy: number, rx: number, ry: number): Pt[] =>
  Array.from({length: 30}, (_, i) => {
    const a = -2.2 + (i / 29) * Math.PI * 2.18;
    const grow = 1 + i * 0.0025;
    return [cx + Math.cos(a) * rx * grow, cy + Math.sin(a) * ry * grow] as Pt;
  });
export const Arrow = ({from, to, p, c = W, w = 4}: {from: Pt; to: Pt; p: number; c?: string; w?: number}) => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const tip = (s: number): Pt => [to[0] - Math.cos(a + s) * 22, to[1] - Math.sin(a + s) * 22];
  return <>
    <Chalk pts={[from, to]} p={p} c={c} w={w}/>
    <Chalk pts={[tip(0.5), to, tip(-0.5)]} p={(p - 0.8) * 5} c={c} w={w} amp={1.5}/>
  </>;
};
export const Hatch = ({x, y, w, h, p, c = Y}: {x: number; y: number; w: number; h: number; p: number; c?: string}) => {
  const lines: Pt[] = [];
  for (let k = 0, i = 12; i < w + h; i += 20, k++) {
    const a: Pt = [x + Math.min(i, w), y + Math.max(0, i - w)];
    const b: Pt = [x + Math.max(0, i - h), y + Math.min(i, h)];
    lines.push(...(k % 2 ? [b, a] : [a, b]));
  }
  return <g opacity={0.45}><Chalk pts={lines} p={p} c={c} w={5} amp={2}/></g>;
};

// Texto que é "escrito" da esquerda para a direita.
export function Write({x, y, children, p, size = 44, c = W, anchor = "start", weight = 600}: {
  x: number; y: number; children: React.ReactNode; p: number; size?: number; c?: string; anchor?: "start" | "middle" | "end"; weight?: number;
}) {
  if (p <= 0) return null;
  const k = Math.min(1, p);
  return <text x={x} y={y} textAnchor={anchor} style={{
    font: `${weight} ${size}px "Caveat Variable", cursive`, fill: c,
    clipPath: k < 1 ? `inset(-20% ${(1 - k) * 100}% -30% -2%)` : undefined,
  }}>{children}</text>;
}
export const Code = ({x, y, line, p, c = W, size = 30}: {x: number; y: number; line: string; p: number; c?: string; size?: number}) =>
  <text x={x} y={y} style={{font: `500 ${size}px "JetBrains Mono Variable", monospace`, fill: c, whiteSpace: "pre"}}>
    {line.slice(0, Math.floor(Math.min(1, Math.max(0, p)) * line.length))}
  </text>;

// ---------- narração ----------
const words = timing.captions.flatMap((c) => c.words);
const clean = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const sceneStart = timing.scenes.map((s) => s.start / FPS);
const sceneLength = timing.scenes.map((s) => s.frames / FPS);
const id = Object.fromEntries(roteiro.map((s, i) => [s.visual, i])) as Record<string, number>;
/** Segundos desde o início da cena em que a palavra é falada. */
function cue(visual: string, word: string, fallback: number) {
  const i = id[visual];
  const hit = words.find((w) => w.start >= sceneStart[i] && w.start < sceneStart[i] + sceneLength[i] && clean(w.text) === clean(word));
  return hit ? hit.start - sceneStart[i] : fallback * sceneLength[i];
}
const q = (t: number, at: number, dur = 0.7) => (t - at) / dur;

// ---------- layout do quadro: caminho em serpentina ----------
const CELL_W = 1450, CELL_H = 860, COLS = 5;
const cell = (i: number): Pt => {
  const row = Math.floor(i / COLS), col = row % 2 ? COLS - 1 - (i % COLS) : i % COLS;
  return [col * CELL_W, row * CELL_H];
};

type S = {t: number};

function Paper({x, y, n, p, c = W}: {x: number; y: number; n: number; p: number; c?: string}) {
  return <g>
    <Chalk pts={[[x, y], [x + 90, y - 3], [x + 93, y + 115], [x + 78, y + 103], [x + 62, y + 117], [x + 46, y + 104], [x + 30, y + 117], [x + 15, y + 105], [x, y + 116], [x, y - 6]]} p={p} c={c} w={4}/>
    <Write x={x + 46} y={y + 52} p={p * 2 - 1} anchor="middle" size={42} c={c}>{n}</Write>
    <Chalk pts={[[x + 18, y + 72], [x + 70, y + 70]]} p={p * 2 - 1.2} c={DIM} w={3}/>
  </g>;
}

function Hook({t}: S) {
  const eight = cue("hook", "oito", 0.25), first = cue("hook", "primeiro", 0.42), all = cue("hook", "comparar", 0.6), end = cue("hook", "Hoje", 0.8);
  const pos = (i: number): Pt => [200 + (i % 4) * 250, 170 + Math.floor(i / 4) * 210];
  return <>
    <Write x={80} y={95} p={q(t, 0.2, 1.4)} size={72}>padaria: os pedidos do dia</Write>
    <Chalk pts={[[84, 118], [660, 112]]} p={q(t, 1.4)} c={Y}/>
    {Array.from({length: 8}, (_, i) => <Paper key={i} x={pos(i)[0]} y={pos(i)[1]} n={i + 1} p={q(t, i < 4 ? 0.8 + i * 0.35 : eight + (i - 4) * 0.2, 0.6)}/>)}
    <Chalk pts={ring(246, 228, 82, 94)} p={q(t, first, 0.8)} c={Y} w={6}/>
    <Write x={355} y={158} p={q(t, first + 0.5)} c={Y} size={40}>só o primeiro?</Write>
    {Array.from({length: 8}, (_, a) => Array.from({length: 7 - a}, (_, b) => {
      const j = a + b + 1, k = a * 7 + b;
      return <g key={k} opacity={0.65}><Chalk pts={[[pos(a)[0] + 46, pos(a)[1] + 58], [pos(j)[0] + 46, pos(j)[1] + 58]]} p={q(t, all + k * 0.055, 0.35)} c={[R, B, G][a % 3]} w={2.5}/></g>;
    }))}
    <Write x={640} y={585} p={q(t, end, 1.6)} size={56} anchor="middle" c={Y}>prever o trabalho ANTES de rodar</Write>
  </>;
}

function Ident({t}: S) {
  return <>
    <Chalk pts={[[330, 130], [260, 134], [256, 520], [332, 524]]} p={q(t, 0, 0.8)} c={Y} w={10}/>
    <Chalk pts={[[950, 130], [1020, 134], [1024, 520], [948, 524]]} p={q(t, 0, 0.8)} c={Y} w={10}/>
    <Write x={640} y={350} p={q(t, 0.2, 0.9)} size={240} anchor="middle" weight={700}>DSA</Write>
    <Write x={640} y={458} p={q(t, 1, 0.8)} size={100} anchor="middle" c={Y}>no quadro</Write>
    <Chalk pts={[[430, 488], [850, 476]]} p={q(t, 1.6, 0.5)} c={W}/>
  </>;
}

const Chapter = ({t, n, title}: S & {n: number; title: string}) => <>
  <Chalk pts={ring(250, 320, 130, 130)} p={q(t, 0, 0.9)} c={Y} w={8}/>
  <Write x={250} y={375} p={q(t, 0.4, 0.5)} size={170} anchor="middle" c={Y}>{n}</Write>
  <Write x={450} y={290} p={q(t, 0.2, 0.5)} size={46} c={DIM}>capítulo</Write>
  <Write x={445} y={385} p={q(t, 0.6, 1.1)} size={92} weight={700}>{title}</Write>
  <Chalk pts={[[450, 420], [1130, 408]]} p={q(t, 1.5, 0.6)}/>
</>;

const X = (n: number) => 170 + n * 62;
const curve = (f: (n: number) => number) => {
  const pts: Pt[] = [];
  for (let n = 0; n <= 14; n += 0.5) {
    const y = 540 - f(n);
    if (y < 120) break;
    pts.push([X(n), y]);
  }
  return pts;
};
const Axes = ({t, at}: S & {at: number}) => <>
  <Arrow from={[170, 540]} to={[170, 105]} p={q(t, at, 0.7)}/>
  <Arrow from={[170, 540]} to={[1080, 536]} p={q(t, at + 0.3, 0.8)}/>
  <Write x={190} y={125} p={q(t, at + 0.8)} size={38} c={DIM}>trabalho</Write>
  <Write x={1040} y={590} p={q(t, at + 1)} size={38} c={DIM}>n</Write>
</>;

function Definition({t}: S) {
  const v = "definition";
  const paper = cue(v, "papel", 0.1), count = cue(v, "quantidade", 0.35), big = cue(v, "Big", 0.45), grows = cue(v, "cresce", 0.6);
  const out = 1 - ramp(t, big - 0.4, big);
  return <>
    <Write x={80} y={75} p={q(t, 0.2, 1)} size={64}>Big O = como o trabalho cresce</Write>
    {out > 0 && <g opacity={out}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Paper key={i} x={250 + i * 135} y={190} n={i + 1} p={q(t, paper + i * 0.18, 0.5)}/>)}
      <Chalk pts={[[250, 340], [275, 372], [630, 370], [657, 400], [684, 370], [1010, 368], [1018, 338]]} p={q(t, count, 0.9)} c={Y}/>
      <Write x={657} y={485} p={q(t, count + 0.7)} size={100} c={Y} anchor="middle">n = 6</Write>
    </g>}
    {t >= big && <>
      <Axes t={t} at={big}/>
      <Chalk pts={curve((x) => x * 27)} p={q(t, grows - 0.8, 2.2)} c={Y} w={7}/>
      <Write x={1000} y={200} p={q(t, grows + 1.4)} size={56} c={Y}>limite superior</Write>
      <Arrow from={[1040, 215]} to={[930, 225]} p={q(t, grows + 2)} c={Y}/>
    </>}
  </>;
}

const values = [2, 4, 1, 3, 8, 5, 6, 9];
const Cells = ({t, at, y = 220, count, from = 0}: S & {at: number; y?: number; count: number; from?: number}) => <>
  {values.slice(from, count).map((v, k) => {
    const i = k + from, x = 150 + i * 125;
    return <g key={i}>
      <Chalk pts={box(x, y, 100, 105)} p={q(t, at + k * 0.18, 0.5)}/>
      <Write x={x + 50} y={y + 76} p={q(t, at + k * 0.18 + 0.3, 0.3)} size={68} anchor="middle">{v}</Write>
      <Write x={x + 50} y={y + 145} p={q(t, at + k * 0.18 + 0.4, 0.3)} size={30} anchor="middle" c={DIM}>[{i}]</Write>
    </g>;
  })}
</>;

function Constant({t}: S) {
  const v = "constant";
  const read = cue(v, "índice", 0.35), four = cue(v, "quatro", 0.45), big = cue(v, "constante", 0.75);
  return <>
    <Write x={80} y={95} p={q(t, 0.2, 1)} size={64}>1) ler o primeiro pedido</Write>
    <Cells t={t} at={0.9} count={4}/>
    <Cells t={t} at={four} from={4} count={8}/>
    <Write x={1170} y={290} p={q(t, four + 1)} size={60}>... 4000</Write>
    <Hatch x={156} y={226} w={88} h={92} p={q(t, read, 0.6)}/>
    <Arrow from={[200, 130]} to={[200, 205]} p={q(t, read, 0.4)} c={Y} w={6}/>
    <Write x={235} y={175} p={q(t, read + 0.3)} size={44} c={Y}>pedidos[0]</Write>
    <Write x={200} y={480} p={q(t, four + 1.5, 1)} size={60}>4 ou 4000 itens: 1 acesso</Write>
    <Write x={940} y={500} p={q(t, big)} size={110} c={G}>O(1)</Write>
    <Chalk pts={ring(1040, 468, 140, 72)} p={q(t, big + 0.6)} c={G} w={6}/>
  </>;
}

function Linear({t}: S) {
  const v = "linear";
  const walk = cue(v, "cursor", 0.2), dbl = cue(v, "dobro", 0.5), big = cue(v, "linear", 0.7), extra = cue(v, "acumula", 0.85);
  const i = t < walk ? -1 : t < dbl ? Math.min(3, Math.floor((t - walk) / Math.max(0.4, (dbl - walk) / 4.5))) : Math.min(7, 3 + Math.floor((t - dbl) / 0.5));
  const total = values.slice(0, i + 1).reduce((a, b) => a + b, 0);
  const cx = 200 + Math.max(0, i) * 125;
  return <>
    <Write x={80} y={95} p={q(t, 0.2, 1)} size={64}>2) somar todos os pedidos</Write>
    <Cells t={t} at={0.8} count={4}/>
    <Cells t={t} at={dbl} from={4} count={8}/>
    {values.slice(0, i + 1).map((_, k) => <Hatch key={k} x={156 + k * 125} y={226} w={88} h={92} p={1}/>)}
    {i >= 0 && <Arrow from={[cx, 135]} to={[cx, 205]} p={1} c={Y} w={6}/>}
    <Write x={200} y={470} p={q(t, walk)} size={58}>total = {total}</Write>
    <Write x={200} y={545} p={q(t, walk + 0.3)} size={58} c={Y}>visitas = {i + 1}</Write>
    <Write x={650} y={500} p={q(t, big)} size={110} c={G}>O(n)</Write>
    <Chalk pts={ring(755, 468, 145, 72)} p={q(t, big + 0.5)} c={G} w={6}/>
    <Write x={930} y={470} p={q(t, extra)} size={44} c={B}>1 variável extra</Write>
    <Write x={930} y={525} p={q(t, extra + 0.5)} size={44} c={B}>memória: O(1)</Write>
  </>;
}

function Grid({t}: S) {
  const v = "grid";
  const six = cue(v, "seis", 0.3), diag = cue(v, "diagonal", 0.55), other = cue(v, "outro", 0.68), quad = cue(v, "quadrática", 0.9);
  let ord = 0;
  return <>
    <Write x={80} y={75} p={q(t, 0.2, 1)} size={64}>3) comparar cada dupla</Write>
    {Array.from({length: 16}, (_, k) => {
      const r = Math.floor(k / 4), c = k % 4, x = 200 + c * 112, y = 130 + r * 112;
      const order = c > r ? ord++ : -1;
      return <g key={k}>
        <Chalk pts={box(x, y, 100, 100)} p={q(t, 0.8 + k * 0.08, 0.4)} c={DIM} w={3}/>
        <Write x={x + 50} y={y + 66} p={q(t, 1 + k * 0.08, 0.3)} anchor="middle" size={42}>{r + 1}·{c + 1}</Write>
        {order >= 0 && <Hatch x={x + 4} y={y + 4} w={92} h={92} p={q(t, six + order * 0.4, 0.4)}/>}
        {c === r && <><Chalk pts={[[x + 18, y + 18], [x + 82, y + 82]]} p={q(t, diag + r * 0.2, 0.25)} c={R} w={6}/><Chalk pts={[[x + 82, y + 18], [x + 18, y + 82]]} p={q(t, diag + r * 0.2 + 0.2, 0.25)} c={R} w={6}/></>}
      </g>;
    })}
    {/* delimita as duas metades da matriz */}
    <Chalk pts={[[308, 122], [656, 118], [652, 462], [308, 122]]} p={q(t, six + 2.6, 1.2)} c={Y} w={7}/>
    <Chalk pts={[[192, 250], [196, 585], [530, 582], [192, 250]]} p={q(t, other, 1.1)} c={R} w={5}/>
    <Write x={770} y={220} p={q(t, six + 2.8)} size={62} c={Y}>6 duplas únicas</Write>
    <Arrow from={[755, 205]} to={[665, 190]} p={q(t, six + 3.2)} c={Y}/>
    <Write x={770} y={330} p={q(t, diag + 0.6)} size={44} c={R}>x = ele com ele mesmo</Write>
    <Write x={770} y={395} p={q(t, other + 0.6)} size={44} c={R}>outra metade = repetida</Write>
    <Write x={770} y={490} p={q(t, other + 1.6, 1)} size={66}>n × (n − 1) / 2</Write>
    <Write x={770} y={575} p={q(t, quad - 0.4)} size={90} c={R}>O(n²)</Write>
  </>;
}

function Growth({t}: S) {
  const v = "growth";
  const ten = cue(v, "Dez", 0.02), hundred = cue(v, "Cem", 0.2), notms = cue(v, "milissegundos", 0.45), why = cue(v, "prever", 0.65);
  return <>
    <Axes t={t} at={0}/>
    <Chalk pts={curve(() => 22)} p={q(t, 0.6, 1.2)} c={G}/>
    <Chalk pts={curve((x) => x * 19)} p={q(t, 1.2, 1.5)} c={Y}/>
    <Chalk pts={curve((x) => x * x * 4.3)} p={q(t, ten, hundred - ten + 2)} c={R} w={8}/>
    <Write x={1060} y={520} p={q(t, 1.8)} size={46} c={G}>O(1)</Write>
    <Write x={1055} y={282} p={q(t, 2.6)} size={46} c={Y}>O(n)</Write>
    <Write x={815} y={140} p={q(t, hundred + 1.5)} size={56} c={R}>O(n²)</Write>
    <Write x={205} y={185} p={q(t, ten)} size={52}>10 pedidos → 45 duplas</Write>
    <Write x={205} y={255} p={q(t, hundred)} size={46} c={R}>100 pedidos → 4.950 duplas</Write>
    <Chalk pts={ring(548, 241, 100, 36)} p={q(t, hundred + 1.4)} c={Y} w={5}/>
    <Write x={640} y={80} p={q(t, notms - 0.3, 1.1)} size={54} anchor="middle">contagem, não milissegundos</Write>
    <Write x={640} y={620} p={q(t, why, 1.2)} size={48} anchor="middle" c={Y}>mostra onde investigar (depois, meça)</Write>
  </>;
}

const sum = ["function somar(valores) {", "  let total = 0;", "  for (const valor of valores) {", "    total += valor;", "  }", "  return total;", "}"];
const SumCode = ({t, at, active = -1}: S & {at: number[]; active?: number}) => <>
  <Chalk pts={box(90, 140, 670, 420)} p={q(t, 0.2, 1)} c={DIM} w={3}/>
  {sum.map((line, i) => <g key={i}>
    {i === active && <Hatch x={105} y={165 + i * 54} w={635} h={44} p={1}/>}
    <Code x={125} y={198 + i * 54} line={line} p={q(t, at[i], 0.9)}/>
  </g>)}
</>;

function CodeScene({t}: S) {
  const v = "code";
  const total = cue(v, "total", 0.2), loop = cue(v, "laço", 0.32), add = cue(v, "somo", 0.45), ret = cue(v, "devolvo", 0.55), ask = cue(v, "Antes", 0.68);
  return <>
    <Write x={90} y={90} p={q(t, 0.2, 1)} size={64}>agora em JavaScript</Write>
    <SumCode t={t} at={[0.8, total, loop, add, add + 1, ret, ret + 0.6]}/>
    <Arrow from={[860, 305]} to={[775, 305]} p={q(t, loop + 0.8)} c={B}/>
    <Write x={875} y={315} p={q(t, loop + 1)} size={44} c={B}>visita cada um</Write>
    <Write x={875} y={430} p={q(t, ask)} size={72} c={Y}>[2, 4, 1, 3]</Write>
    <Write x={875} y={505} p={q(t, ask + 0.8)} size={48}>quanto dá?</Write>
    <Write x={875} y={565} p={q(t, ask + 1.6)} size={48}>quantas visitas?</Write>
  </>;
}

function Trace({t}: S) {
  const v = "trace";
  const beats = [cue(v, "dois", 0.15), cue(v, "seis", 0.2), cue(v, "sete", 0.24), cue(v, "dez", 0.28)];
  const dbl = cue(v, "dobrar", 0.55);
  const i = beats.filter((a) => t >= a).length - 1;
  const doubled = t >= dbl + 0.8;
  return <>
    <Write x={90} y={90} p={q(t, 0.2, 1)} size={64}>seguindo o acumulador</Write>
    <SumCode t={t} at={sum.map((_, k) => 0.2 + k * 0.1)} active={i < 0 ? 1 : t > beats[3] + 1.4 ? 5 : 3}/>
    {[2, 4, 1, 3].map((n, k) => <g key={k}>
      <Chalk pts={box(850 + k * 95, 160, 80, 80)} p={q(t, 0.6 + k * 0.15, 0.4)}/>
      <Write x={890 + k * 95} y={218} p={1} anchor="middle" size={54}>{n}</Write>
      {k === i && !doubled && <Chalk pts={ring(890 + k * 95, 200, 52, 52)} p={q(t, beats[k], 0.3)} c={Y} w={6}/>}
      <Write x={890 + k * 95} y={300} p={q(t, dbl + k * 0.2, 0.3)} anchor="middle" size={54} c={B}>{n * 2}</Write>
    </g>)}
    <Write x={850} y={390} p={1} size={52}>total: 0 {[2, 6, 7, 10].slice(0, i + 1).map((n) => `→ ${n} `)}</Write>
    <Write x={850} y={465} p={q(t, beats[0])} size={56} c={Y}>visitas: {i + 1}</Write>
    <Write x={850} y={540} p={q(t, dbl + 1.2, 1)} size={48} c={B}>total 20, visitas: 4 ainda</Write>
    <Chalk pts={[[850, 562], [1250, 556]]} p={q(t, dbl + 2.4)} c={B}/>
  </>;
}

function Terminal({t}: S) {
  const v = "terminal";
  const a = cue(v, "quatro", 0.15), b = cue(v, "oito", 0.65);
  const rows = [[4, 1, 4, 6, a], [8, 1, 8, 28, b], [16, 1, 16, 120, b + 2.8]] as const;
  return <>
    <Code x={150} y={90} line="$ node comparar.mjs" p={q(t, 0.2, 1)} c={Y} size={38}/>
    {[["n", 200, W], ["acesso", 430, G], ["soma", 710, Y], ["duplas", 1000, R]].map(([label, x, c]) =>
      <Write key={label} x={x as number} y={185} p={q(t, 0.8)} size={56} c={c as string} anchor="middle">{label}</Write>)}
    <Chalk pts={[[130, 215], [1150, 208]]} p={q(t, 1.2)}/>
    {[310, 560, 850].map((x) => <Chalk key={x} pts={[[x, 140], [x + 4, 570]]} p={q(t, 1.4)} c={DIM} w={3}/>)}
    {rows.map(([n, x, y, z, at], r) => [n, x, y, z].map((val, k) =>
      <Write key={`${r}-${k}`} x={[200, 430, 710, 1000][k]} y={305 + r * 115} p={q(t, at + k * 0.35, 0.4)} size={76} anchor="middle" c={[W, G, Y, R][k]}>{val}</Write>))}
    <Chalk pts={ring(1000, 510, 100, 55)} p={q(t, b + 4.4)} c={R} w={6}/>
  </>;
}

function Apply({t}: S) {
  const v = "apply";
  const items = [
    [cue(v, "agregar", 0.2), "somar pedidos", "relatório de valores", "O(n)", Y],
    [cue(v, "auditar", 0.45), "comparar pares", "auditar combinações", "O(n²)", R],
    [cue(v, "identificador", 0.7), "achar repetido", "precisa de cada par?", "investigue", G],
  ] as const;
  return <>
    <Write x={640} y={95} p={q(t, 0.2, 1.2)} size={68} anchor="middle">no backend: qual é a pergunta?</Write>
    {items.map(([at, head, sub, tag, c], i) => {
      const y = 180 + i * 140, from = Math.min(at, 1.6 + i * 100 * 0);
      const start = i === 0 ? from : at;
      return <g key={head}>
        <Arrow from={[110, y + 40]} to={[185, y + 40]} p={q(t, start, 0.4)} c={c}/>
        <Write x={220} y={y + 55} p={q(t, start + 0.2, 0.8)} size={66}>{head}</Write>
        <Write x={620} y={y + 53} p={q(t, start + 0.9, 0.8)} size={42} c={DIM}>{sub}</Write>
        <Write x={1120} y={y + 55} p={q(t, start + 1.5, 0.5)} size={56} c={c} anchor="middle">{tag}</Write>
        <Chalk pts={ring(1120, y + 36, 112, 45)} p={q(t, start + 1.9, 0.6)} c={c}/>
      </g>;
    })}
  </>;
}

function Memory({t}: S) {
  const v = "memory";
  const acc = cue(v, "acumulador", 0.3), copy = cue(v, "cópia", 0.55);
  return <>
    <Write x={640} y={85} p={q(t, 0.2, 1.2)} size={68} anchor="middle">tempo e memória: duas contas</Write>
    <Chalk pts={[[640, 130], [646, 580]]} p={q(t, 0.8)} c={DIM}/>
    {([[90, "somar", 1, acc, G, "O(1) extra"], [700, "copiar a lista", 6, copy, R, "O(n) extra"]] as const).map(([x, name, n, at, c, big]) => <g key={name}>
      <Write x={x} y={180} p={q(t, 1)} size={56}>{name}</Write>
      <Write x={x} y={235} p={q(t, 1.3)} size={34} c={DIM}>entrada (já existe)</Write>
      {[0, 1, 2, 3, 4, 5].map((k) => <Chalk key={k} pts={box(x + k * 78, 255, 62, 62)} p={q(t, 1.4 + k * 0.1, 0.4)}/>)}
      <Write x={x} y={385} p={q(t, at - 0.2)} size={34} c={c}>memória nova</Write>
      {Array.from({length: n}, (_, k) => <g key={k}>
        <Chalk pts={box(x + k * 78, 405, 62, 62)} p={q(t, at + k * 0.2, 0.3)} c={c}/>
        <Hatch x={x + k * 78 + 3} y={408} w={56} h={56} p={q(t, at + k * 0.2 + 0.2, 0.3)} c={c}/>
      </g>)}
      <Write x={x + 100} y={565} p={q(t, at + 1.4)} size={74} c={c}>{big}</Write>
    </g>)}
  </>;
}

function Limits({t}: S) {
  const v = "limits";
  const machine = cue(v, "Máquina", 0.02), small = cue(v, "pequena", 0.4), compare = cue(v, "comparar", 0.5), both = cue(v, "peças", 0.9);
  return <>
    <Chalk pts={ring(450, 300, 330, 205)} p={q(t, 1, 1.3)} c={Y}/>
    <Chalk pts={ring(830, 300, 330, 205)} p={q(t, machine, 1.3)} c={B}/>
    <Write x={300} y={235} p={q(t, 1.6)} size={80} anchor="middle" c={Y}>Big O</Write>
    <Write x={300} y={310} p={q(t, 2.2)} size={42} anchor="middle">como cresce</Write>
    <Write x={980} y={235} p={q(t, machine + 0.6)} size={72} anchor="middle" c={B}>benchmark</Write>
    {["máquina", "runtime", "dados"].map((w, i) => <Write key={w} x={980} y={300 + i * 52} p={q(t, machine + 1 + i * 0.5)} size={42} anchor="middle">{w}</Write>)}
    <Write x={640} y={315} p={q(t, both - 0.5)} size={46} anchor="middle" c={G}>diagnóstico</Write>
    <Write x={640} y={75} p={q(t, small - 1.5, 1.2)} size={46} anchor="middle">entrada pequena pode inverter o resultado</Write>
    <Write x={640} y={590} p={q(t, compare, 1.6)} size={48} anchor="middle" c={G}>mesmos dados · repetir · informar ambiente</Write>
  </>;
}

function Challenge({t}: S) {
  const v = "challenge";
  const keep = cue(v, "guarda", 0.35), draw = cue(v, "Desenha", 0.6), pause = cue(v, "pausar", 0.9);
  const vals = [3, 9, 2, 11, 5];
  const i = t < draw ? -1 : Math.min(4, Math.floor((t - draw) / 0.9));
  return <>
    <Write x={90} y={90} p={q(t, 0.2, 1)} size={68}>sua vez: findMax</Write>
    {["$ cd /unidade/dsa/dsa-01/findMax", "$ ide", "function findMax(valores) {", "  // sua tentativa", "}", "$ test"].map((line, k) =>
      <Code key={k} x={90} y={180 + k * 52} line={line} p={q(t, 0.8 + k * 0.7, 0.8)} size={27} c={line.startsWith("$") ? Y : W}/>)}
    {vals.map((n, k) => <g key={k}>
      <Chalk pts={box(740 + k * 98, 170, 78, 84)} p={q(t, keep - 1 + k * 0.12, 0.4)}/>
      <Write x={779 + k * 98} y={230} p={q(t, keep - 0.6 + k * 0.12, 0.3)} size={52} anchor="middle">{n}</Write>
      {k === i && <Chalk pts={ring(779 + k * 98, 212, 52, 54)} p={1} c={Y} w={6}/>}
    </g>)}
    <Write x={750} y={355} p={q(t, keep)} size={52}>maior até agora:</Write>
    <Write x={1110} y={360} p={q(t, keep + 0.5)} size={90} c={Y}>{i < 0 ? "?" : Math.max(...vals.slice(0, i + 1))}</Write>
    <Chalk pts={box(780, 430, 400, 100)} p={q(t, pause, 0.7)} c={Y}/>
    <Write x={980} y={497} p={q(t, pause + 0.4)} size={60} anchor="middle" c={Y}>pause e tente</Write>
    <Write x={90} y={575} p={q(t, 3, 1.5)} size={36} c={DIM}>github.com/andredeomondes/backend-engineering-forge</Write>
  </>;
}

function Tests({t}: S) {
  const v = "tests";
  const rows = [
    [cue(v, "único", 0.1), "[7]", "um elemento", Y],
    [cue(v, "negativos", 0.25), "[-8, -2, -5]", "começou com 0? quebra aqui", R],
    [cue(v, "vazia", 0.65), "[ ]", "o que o enunciado promete?", G],
  ] as const;
  return <>
    <Write x={90} y={95} p={q(t, 0.2, 1)} size={68}>teste a fronteira</Write>
    {rows.map(([at, value, why, c], i) => <g key={value}>
      <Chalk pts={box(110, 170 + i * 140, 70, 70)} p={q(t, at, 0.4)}/>
      <Chalk pts={[[122, 205 + i * 140], [142, 228 + i * 140], [192, 160 + i * 140]]} p={q(t, at + 1.2, 0.4)} c={c} w={9}/>
      <Code x={235} y={218 + i * 140} line={value} p={q(t, at, 0.6)} c={c} size={44}/>
      <Write x={640} y={222 + i * 140} p={q(t, at + 0.6, 1)} size={48}>{why}</Write>
    </g>)}
  </>;
}

function Recap({t}: S) {
  const v = "recap";
  const next = cue(v, "próximo", 0.7);
  return <>
    <Write x={640} y={100} p={q(t, 0.2, 1.2)} size={70} anchor="middle">antes de rodar, pergunte:</Write>
    {([[0.8, "1. o que é n?", Y], [cue(v, "trabalho", 0.4), "2. que trabalho cresce?", R], [cue(v, "memória", 0.5), "3. o que fica na memória?", G]] as const).map(([at, text, c], i) =>
      <g key={text}>
        <Write x={290} y={230 + i * 105} p={q(t, at, 0.9)} size={70}>{text}</Write>
        <Chalk pts={[[290, 252 + i * 105], [900, 246 + i * 105]]} p={q(t, at + 0.8)} c={c}/>
      </g>)}
    <Write x={640} y={580} p={q(t, next, 1.6)} size={48} anchor="middle" c={B}>próximo: a estrutura muda o que fica rápido</Write>
  </>;
}

const regions: Record<string, React.FC<S>> = {
  hook: Hook, ident: Ident, definition: Definition, constant: Constant, linear: Linear, grid: Grid, growth: Growth,
  code: CodeScene, trace: Trace, terminal: Terminal, apply: Apply, memory: Memory, limits: Limits,
  "chapter-1": (p) => <Chapter {...p} n={1} title="o tamanho do problema"/>,
  "chapter-2": (p) => <Chapter {...p} n={2} title="do quadro ao código"/>,
  "chapter-3": (p) => <Chapter {...p} n={3} title="agora é com você"/>,
  challenge: Challenge, tests: Tests, recap: Recap,
};

// ---------- câmera ----------
// Cada foco: [cena, segundo na cena, x, y, zoom] em coordenadas locais da região.
type Focus = [string, number, number, number, number];
const closeups: Focus[] = [
  ["hook", 0, 600, 330, 1.05],
  ["hook", cue("hook", "primeiro", 0.42) - 0.3, 500, 290, 1.28],
  ["hook", cue("hook", "comparar", 0.6) - 0.4, 640, 345, 1],
  ["definition", cue("definition", "quantidade", 0.35), 657, 345, 1.18],
  ["definition", cue("definition", "Big", 0.45) - 0.3, 640, 345, 1],
  ["constant", cue("constant", "índice", 0.35) - 0.3, 500, 300, 1.28],
  ["constant", cue("constant", "quatro", 0.45), 690, 340, 0.93],
  ["constant", cue("constant", "constante", 0.75), 690, 370, 1.02],
  ["linear", cue("linear", "cursor", 0.2), 520, 350, 1.18],
  ["linear", cue("linear", "dobro", 0.5) - 0.3, 650, 345, 0.98],
  ["linear", cue("linear", "acumula", 0.85), 690, 370, 1.02],
  ["grid", cue("grid", "seis", 0.3) - 0.4, 640, 350, 1.1],
  ["grid", cue("grid", "diagonal", 0.55), 620, 355, 1.1],
  ["grid", cue("grid", "outro", 0.68) + 1.4, 760, 350, 1],
  ["grid", cue("grid", "quadrática", 0.9) - 0.8, 760, 390, 1.12],
  ["growth", cue("growth", "Cem", 0.2), 580, 320, 1.15],
  ["growth", cue("growth", "milissegundos", 0.45) - 1, 640, 345, 1],
  ["code", cue("code", "total", 0.2) - 0.3, 590, 350, 1.08],
  ["code", cue("code", "Antes", 0.68) - 0.4, 670, 360, 1.0],
  ["trace", cue("trace", "dois", 0.15) - 0.5, 700, 345, 1.05],
  ["trace", cue("trace", "dobrar", 0.55), 760, 375, 1.08],
  ["terminal", cue("terminal", "oito", 0.65) + 3.2, 690, 370, 1.08],
  ["memory", cue("memory", "acumulador", 0.3), 520, 365, 1.14],
  ["memory", cue("memory", "cópia", 0.55), 760, 365, 1.14],
  ["memory", cue("memory", "cópia", 0.55) + 4, 640, 345, 1],
  ["challenge", cue("challenge", "guarda", 0.35) - 0.5, 720, 335, 1.08],
  ["challenge", cue("challenge", "pausar", 0.9) - 1, 640, 345, 1],
];
type Key = {at: number; x: number; y: number; z: number; move: number};
const keys: Key[] = [
  ...roteiro.map((s, i): Key => {
    const [ox, oy] = cell(i);
    return {at: sceneStart[i], x: ox + 640, y: oy + 345, z: 1, move: s.section === "VINHETA" ? 0.9 : 1.3};
  }),
  ...closeups.map(([v, s, x, y, z]): Key => {
    const [ox, oy] = cell(id[v]);
    return {at: sceneStart[id[v]] + Math.max(0, s), x: ox + x, y: oy + y, z, move: s <= 0 ? 0 : 1.4};
  }),
].filter((k) => k.move > 0 || k.at === 0).sort((a, b) => a.at - b.at);

const rows = Math.ceil(roteiro.length / COLS);
function camera(time: number) {
  let current = {x: closeups[0][2], y: closeups[0][3], z: closeups[0][4]};
  for (const key of keys) {
    if (time < key.at) break;
    const k = ramp(time, key.at, key.at + Math.max(0.01, key.move));
    const far = Math.min(1, Math.hypot(key.x - current.x, key.y - current.y) / CELL_W);
    // em viagens longas a câmera recua e mostra o quadro em volta
    const dip = 1 - 0.38 * far * Math.sin(Math.PI * k);
    current = {x: current.x + (key.x - current.x) * k, y: current.y + (key.y - current.y) * k, z: (current.z + (key.z - current.z) * k) * dip};
  }
  // plano final: o quadro inteiro
  const last = sceneStart[id.recap] + sceneLength[id.recap];
  const out = ramp(time, last - 3.6, last - 1);
  const bw = COLS * CELL_W, bh = rows * CELL_H;
  return {
    x: current.x + (bw / 2 - 85 - current.x) * out + Math.sin(time * 0.37) * 5 * (1 - out),
    y: current.y + (bh / 2 - 100 - current.y) * out + Math.cos(time * 0.29) * 4 * (1 - out),
    z: current.z * Math.pow(1280 / bw / current.z, out),
  };
}

export function BigOBoard() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const cam = camera(time);
  const caption = timing.captions.find((c) => c.start <= time && time < c.end);
  const active = caption?.words.findLastIndex((w) => w.start <= time);
  const view = {w: 1280 / cam.z, h: 720 / cam.z};
  return <AbsoluteFill style={{background: "#1d2b25", overflow: "hidden"}}>
    <Audio src={staticFile("mix-pro.mp3")}/>
    <svg width="1280" height="720" viewBox={`${cam.x - view.w / 2} ${cam.y - view.h / 2 + 15 / cam.z} ${view.w} ${view.h}`}>
      <defs>
        {/* marcas de apagador */}
        <radialGradient id="smudge"><stop offset="0" stopColor="#e8efe4" stopOpacity="0.075"/><stop offset="1" stopColor="#e8efe4" stopOpacity="0"/></radialGradient>
        <pattern id="grain" width="512" height="512" patternUnits="userSpaceOnUse"><image href={staticFile("chalk-noise.png")} width="512" height="512"/></pattern>
      </defs>
      {Array.from({length: 46}, (_, i) => <ellipse key={i} cx={random(`sx${i}`) * COLS * CELL_W} cy={random(`sy${i}`) * rows * CELL_H}
        rx={250 + random(`sw${i}`) * 500} ry={90 + random(`sh${i}`) * 160} fill="url(#smudge)"
        transform={`rotate(${random(`sr${i}`) * 30 - 15} ${random(`sx${i}`) * COLS * CELL_W} ${random(`sy${i}`) * rows * CELL_H})`}/>)}
      <BoilContext.Provider value={Math.floor(frame / 8) % 3}>
        {roteiro.map((scene, i) => {
          const [ox, oy] = cell(i);
          const t = time - sceneStart[i];
          const visible = ox < cam.x + view.w / 2 && ox + 1350 > cam.x - view.w / 2 && oy < cam.y + view.h / 2 && oy + 720 > cam.y - view.h / 2;
          if (t < 0 || !visible) return null;
          const Region = regions[scene.visual];
          // depois que a câmera sai, a região fica no estado final
          return <g key={scene.visual} transform={`translate(${ox} ${oy})`}><Region t={Math.min(t, sceneLength[i] + 2)}/></g>;
        })}
        {/* setas ligando uma região à próxima, como num mapa */}
        {roteiro.slice(1).map((s, k) => {
          const a = cell(k), b = cell(k + 1);
          const p = (time - sceneStart[k + 1] + 0.2) / 1;
          const from: Pt = a[1] !== b[1] ? [a[0] + 640, a[1] + 650] : [a[0] + (b[0] > a[0] ? 1300 : -20), a[1] + 345];
          const to: Pt = a[1] !== b[1] ? [b[0] + 640, b[1] + 20] : [b[0] + (b[0] > a[0] ? -20 : 1300), b[1] + 345];
          return <g key={s.visual} opacity={0.35}><Arrow from={from} to={to} p={p} c={DIM} w={6}/></g>;
        })}
      </BoilContext.Provider>
      <rect x={cam.x - view.w} y={cam.y - view.h} width={view.w * 2} height={view.h * 2} fill="url(#grain)"/>
    </svg>
    <AbsoluteFill style={{boxShadow: "inset 0 0 190px #000b"}}/>
    {caption && <div style={{position: "absolute", left: 0, right: 0, bottom: 28, textAlign: "center"}}>
      <span style={{display: "inline-block", padding: "6px 18px", borderRadius: 8, background: "#0d1512d9", font: '700 30px "Geist Variable", sans-serif', color: W}}>
        {caption.words.map((w, i) => <span key={w.start} style={{color: i === active ? Y : undefined, marginRight: i === caption.words.length - 1 ? 0 : "0.27em"}}>{w.text}</span>)}
      </span>
    </div>}
    <div style={{position: "absolute", right: 30, top: 22, font: '600 26px "Caveat Variable", cursive', color: "#eef0e688"}}>andredeomondes.dev</div>
  </AbsoluteFill>;
}
