// Aula de Big O num quadro negro único, com quizzes e exercício corrigido.
import React from "react";
import {AbsoluteFill, Easing, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Audio} from "@remotion/media";
import timing from "./aula-timing.json";
import {Arrow, BoilContext, Chalk, Code, Hatch, Write, box, ring} from "./bigo-board";

const W = "#e9ece2", Y = "#ffdf73", R = "#ff8f85", G = "#9de3a0", B = "#8fcdf5", DIM = "#7f8c80";
const FPS = 24;
const curveInOut = Easing.bezier(0.65, 0, 0.35, 1);
const curveOut = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ramp = (v: number, a: number, b: number, easing = curveInOut) => interpolate(v, [a, b], [0, 1], {...clamp, easing});
const q = (t: number, at: number, dur = 0.8) => ramp(t, at, at + dur);
const pop = (t: number, at: number) => spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 11, mass: 0.7, stiffness: 140}});

type S = {t: number; L: number[]};
type Pt = [number, number];

/** Entrada com mola: cresce a partir do centro. */
const Pop = ({t, at, x, y, children}: {t: number; at: number; x: number; y: number; children: React.ReactNode}) =>
  t < at ? null : <g opacity={ramp(t, at, at + 0.25)} transform={`translate(${x} ${y}) scale(${0.55 + 0.45 * pop(t, at)}) translate(${-x} ${-y})`}>{children}</g>;

const Title = ({t, children, c = W}: {t: number; children: React.ReactNode; c?: string}) => <>
  <Write x={80} y={82} p={q(t, 0.5, 1.1)} size={66} c={c}>{children}</Write>
  <Chalk pts={[[84, 104], [560, 99]]} p={q(t, 1.2, 0.7)} c={Y}/>
</>;

const Ticket = ({t, at, x, y, n, hot}: {t: number; at: number; x: number; y: number; n: number | string; hot?: boolean}) =>
  <Pop t={t} at={at} x={x + 40} y={y + 50}>
    <Chalk pts={[[x, y], [x + 80, y - 2], [x + 82, y + 100], [x + 66, y + 90], [x + 52, y + 102], [x + 40, y + 90], [x + 26, y + 102], [x + 13, y + 91], [x, y + 101], [x, y - 5]]} p={1} c={hot ? Y : W} w={4}/>
    <Write x={x + 41} y={y + 52} p={1} anchor="middle" size={40} c={hot ? Y : W}>{n}</Write>
  </Pop>;

const Cell = ({t, at, x, y, v, size = 96}: {t: number; at: number; x: number; y: number; v: React.ReactNode; size?: number}) =>
  <Pop t={t} at={at} x={x + size / 2} y={y + size / 2}>
    <Chalk pts={box(x, y, size, size)} p={q(t, at, 0.45)}/>
    <Write x={x + size / 2} y={y + size * 0.7} p={1} size={size * 0.62} anchor="middle">{v}</Write>
  </Pop>;

function Opening({t, L}: S) {
  return <>
    <Title t={t}>os pedidos da padaria</Title>
    {[0, 1, 2, 3].map((i) => <Ticket key={i} t={t} at={L[0] + 1 + i * 0.3} x={120 + i * 110} y={180} n={i + 1}/>)}
    <Arrow from={[600, 232]} to={[690, 232]} p={q(t, L[0] + 4)} c={Y}/>
    {Array.from({length: 40}, (_, i) => <Pop key={i} t={t} at={L[0] + 4.4 + i * 0.045} x={750 + (i % 8) * 56} y={170 + Math.floor(i / 8) * 66}><Chalk pts={box(732 + (i % 8) * 56, 140 + Math.floor(i / 8) * 66 + random(`y${i}`) * 8, 36, 46)} p={1} w={3}/></Pop>)}
    <Write x={955} y={545} p={q(t, L[0] + 6)} size={54} anchor="middle" c={Y}>4.000</Write>
    <Write x={330} y={410} p={q(t, L[1], 1.6)} size={58} anchor="middle">continua rápido?</Write>
    <Chalk pts={ring(330, 392, 220, 58)} p={q(t, L[1] + 1.4, 1)} c={R}/>
    <Pop t={t} at={L[2] + 2} x={360} y={540}><Write x={360} y={565} p={1} size={110} anchor="middle" c={Y}>Big O</Write></Pop>
  </>;
}

function Idea({t, L}: S) {
  return <>
    <Title t={t}>duas palavras antes</Title>
    <Write x={110} y={220} p={q(t, L[0] + 0.3)} size={120} c={Y}>n</Write>
    <Write x={210} y={205} p={q(t, L[0] + 1.4)} size={50}>= tamanho da entrada</Write>
    {[0, 1, 2, 3, 4, 5].map((i) => <Ticket key={i} t={t} at={L[0] + 2.4 + i * 0.18} x={660 + i * 95} y={140} n={i + 1}/>)}
    <Chalk pts={[[660, 265], [685, 292], [925, 290], [948, 318], [972, 290], [1200, 288], [1218, 262]]} p={q(t, L[0] + 3.8)} c={Y}/>
    <Write x={948} y={368} p={q(t, L[0] + 4.4)} size={52} anchor="middle" c={Y}>n = 6</Write>
    <Write x={110} y={380} p={q(t, L[1] + 0.2)} size={62} c={B}>operação</Write>
    {["ler", "somar", "comparar"].map((word, i) => <Pop key={word} t={t} at={L[1] + 2 + i * 0.8} x={190 + i * 235} y={445}>
      <Chalk pts={box(95 + i * 235, 410, 195, 70)} p={1} c={B}/><Write x={192 + i * 235} y={460} p={1} size={46} anchor="middle">{word}</Write>
    </Pop>)}
    <Write x={640} y={580} p={q(t, L[2] + 2.4, 2)} size={50} anchor="middle">o n cresce → quantas operações a mais?</Write>
    <Chalk pts={[[250, 602], [1030, 594]]} p={q(t, L[2] + 4)} c={Y} w={6}/>
  </>;
}

const orders = [2, 4, 1, 3, 8, 5, 6, 9];

function Constant({t, L}: S) {
  const grown = ramp(t, L[2] + 0.5, L[2] + 5);
  const n = Math.round(4 + grown ** 2 * 3996);
  return <>
    <Title t={t}>caso 1: só o primeiro</Title>
    {orders.slice(0, 4).map((v, i) => <Cell key={i} t={t} at={L[0] + 0.6 + i * 0.18} x={150 + i * 120} y={210} v={v}/>)}
    {orders.slice(4).map((v, i) => <Cell key={i} t={t} at={L[2] + 0.8 + i * 0.25} x={630 + i * 120} y={210} v={v}/>)}
    <Write x={1125} y={280} p={q(t, L[2] + 2)} size={60}>...</Write>
    <Arrow from={[198, 122 + 18 * Math.sin(t * 4)]} to={[198, 196]} p={q(t, L[1] + 0.2, 0.5)} c={Y} w={7}/>
    <Hatch x={156} y={216} w={84} h={84} p={q(t, L[1] + 0.8)}/>
    <Chalk pts={ring(198, 258, 72, 72)} p={q(t, L[1] + 1.2)} c={Y} w={6}/>
    <Write x={150} y={420} p={q(t, L[1] + 1.5)} size={46} c={DIM}>itens na lista</Write>
    <Write x={150} y={505} p={q(t, L[1] + 1.5)} size={100}>{n.toLocaleString("pt-BR")}</Write>
    <Write x={520} y={420} p={q(t, L[1] + 1.8)} size={46} c={DIM}>passos</Write>
    <Write x={520} y={505} p={q(t, L[1] + 1.8)} size={100} c={Y}>1</Write>
    <Pop t={t} at={L[3] + 1.8} x={960} y={465}><Write x={960} y={500} p={1} size={130} anchor="middle" c={G}>O(1)</Write></Pop>
    <Chalk pts={ring(960, 462, 170, 80)} p={q(t, L[3] + 2.2)} c={G} w={6}/>
  </>;
}

function Linear({t, L}: S) {
  const second = L[2] + 3.4;
  const i = t < L[1] + 2.5 ? -1 : t < second ? Math.min(3, Math.floor((t - L[1] - 2.5) / 0.75)) : Math.min(7, 3 + Math.floor((t - second) / 0.5));
  const total = orders.slice(0, i + 1).reduce((a, b) => a + b, 0);
  return <>
    <Title t={t}>caso 2: somar o dia</Title>
    {orders.map((v, k) => <Cell key={k} t={t} at={(k < 4 ? L[0] + 0.5 + k * 0.18 : second + (k - 4) * 0.15)} x={150 + k * 125} y={185} v={v}/>)}
    {orders.slice(0, i + 1).map((_, k) => <Hatch key={k} x={156 + k * 125} y={191} w={84} h={84} p={1}/>)}
    {i >= 0 && <Chalk pts={ring(198 + i * 125, 233, 68, 68)} p={1} c={Y} w={6}/>}
    <Write x={150} y={400} p={q(t, L[1] + 1)} size={60}>total = {total}</Write>
    <Write x={150} y={475} p={q(t, L[1] + 1.3)} size={60} c={Y}>visitas = {i + 1}</Write>
    {/* gráfico: cada visita vira um ponto na reta */}
    <Arrow from={[620, 560]} to={[620, 330]} p={q(t, L[2])}/>
    <Arrow from={[620, 560]} to={[1130, 560]} p={q(t, L[2] + 0.3)}/>
    <Write x={632} y={345} p={q(t, L[2] + 0.8)} size={34} c={DIM}>visitas</Write>
    <Write x={1140} y={575} p={q(t, L[2] + 0.8)} size={40} c={DIM}>n</Write>
    {orders.slice(0, i + 1).map((_, k) => <circle key={k} cx={620 + (k + 1) * 58} cy={560 - (k + 1) * 25} r={9} fill={Y}/>)}
    <Chalk pts={[[620, 560], [1084, 360]]} p={q(t, L[3] + 0.3, 1.2)} c={Y}/>
    <Pop t={t} at={L[3] + 3.6} x={300} y={560}><Write x={300} y={590} p={1} size={110} anchor="middle" c={G}>O(n)</Write></Pop>
  </>;
}

const ringPos = (i: number, n: number, cx: number, cy: number, r: number): Pt =>
  [cx + r * Math.cos(-Math.PI / 2 + (i / n) * Math.PI * 2), cy + r * Math.sin(-Math.PI / 2 + (i / n) * Math.PI * 2)];
function Handshake({t, at, n, cx, cy, r, step}: {t: number; at: number; n: number; cx: number; cy: number; r: number; step: number}) {
  let k = 0, done = 0;
  const lines = Array.from({length: n}, (_, a) => Array.from({length: n - a - 1}, (_, b) => {
    const j = a + b + 1, start = at + k++ * step;
    if (t > start + step) done++;
    return <Chalk key={`${a}-${j}`} pts={[ringPos(a, n, cx, cy, r), ringPos(j, n, cx, cy, r)]} p={q(t, start, Math.max(0.25, step))} c={[Y, G, B, R][a % 4]} w={n > 4 ? 2.5 : 4}/>;
  }));
  return <>
    {lines}
    {Array.from({length: n}, (_, i) => {
      const [x, y] = ringPos(i, n, cx, cy, r);
      return <Pop key={i} t={t} at={at - 1 + i * 0.1} x={x} y={y}><circle cx={x} cy={y} r={24} fill="#0c110f"/><Chalk pts={ring(x, y, 24, 24)} p={1}/><Write x={x} y={y + 11} p={1} size={34} anchor="middle">{i + 1}</Write></Pop>;
    })}
    <Write x={cx} y={cy + r + 85} p={q(t, at)} size={58} anchor="middle" c={Y}>{done} comparações</Write>
  </>;
}

function Quadratic({t, L}: S) {
  return <>
    <Title t={t}>caso 3: todos com todos</Title>
    <Handshake t={t} at={L[1] + 1.2} n={4} cx={270} cy={320} r={130} step={0.9}/>
    {t >= L[2] - 0.5 && <Handshake t={t} at={L[2] + 1.2} n={8} cx={670} cy={320} r={150} step={0.1}/>}
    <Code x={905} y={230} size={24} line="for (const a of lista)" p={q(t, L[3] + 0.3)}/>
    <Code x={935} y={272} size={24} line="for (const b of lista)" p={q(t, L[3] + 1.1)}/>
    <Code x={965} y={314} size={24} line="comparar(a, b);" p={q(t, L[3] + 1.9)}/>
    <Chalk pts={[[890, 195], [878, 205], [878, 325], [892, 335]]} p={q(t, L[3] + 2.4)} c={R} w={6}/>
    <Pop t={t} at={L[3] + 3.8} x={1050} y={450}><Write x={1050} y={485} p={1} size={120} anchor="middle" c={R}>O(n²)</Write></Pop>
    <Chalk pts={ring(1050, 450, 150, 76)} p={q(t, L[3] + 4.2)} c={R} w={6}/>
  </>;
}

function Chart({t, L}: S) {
  const stage = t >= L[2];
  const rows = [["O(1)", G, 1, 1], ["O(n)", Y, 10, 1000], ["O(n²)", R, 100, 1000000]] as const;
  return <>
    <Title t={t}>lado a lado</Title>
    <Write x={640} y={180} p={q(t, stage ? L[2] : L[1], 0.8)} size={56} anchor="middle" c={B}>{stage ? "n = 1.000" : "n = 10"}</Write>
    {rows.map(([label, c, small, big], i) => {
      const y = 230 + i * 105;
      const a = ramp(t, L[1] + 0.8 + i * 0.7, L[1] + 1.8 + i * 0.7, curveOut);
      const b = ramp(t, L[2] + 1.2 + i * 1.1, L[2] + 2.6 + i * 1.1, curveOut);
      const width = stage ? [6, 60, 640][i] * b + [6, 40, 400][i] * (1 - b) : [6, 40, 400][i] * a;
      const value = stage && b > 0 ? Math.round(small + (big - small) * b) : Math.round(small * a);
      return <g key={label}>
        <Write x={110} y={y + 50} p={q(t, 1 + i * 0.4)} size={60} c={c}>{label}</Write>
        <Chalk pts={box(290, y + 8, Math.max(6, width), 52)} p={a > 0 ? 1 : 0} c={c} w={4}/>
        <Hatch x={293} y={y + 11} w={Math.max(4, width - 6)} h={46} p={a > 0 ? 1 : 0} c={c}/>
        <Write x={310 + Math.max(6, width)} y={y + 52} p={a} size={52}>{value.toLocaleString("pt-BR")}</Write>
      </g>;
    })}
    <Write x={640} y={595} p={q(t, L[3] + 0.4, 2)} size={56} anchor="middle" c={Y}>o formato da curva manda</Write>
  </>;
}

function Rules({t, L}: S) {
  const rules = [
    ["1 laço pela lista", "for (x of lista)", "O(n)", Y],
    ["laço dentro de laço", "for a ... for b ...", "O(n²)", R],
    ["constantes saem", "2n + 3", "O(n)", G],
  ] as const;
  return <>
    <Title t={t}>como ler no código</Title>
    {rules.map(([name, code, big, c], i) => {
      const at = L[i + 1], y = 165 + i * 150;
      return <g key={name}>
        <Pop t={t} at={at} x={130} y={y + 50}><Chalk pts={ring(130, y + 50, 42, 42)} p={1} c={c}/><Write x={130} y={y + 68} p={1} size={56} anchor="middle" c={c}>{i + 1}</Write></Pop>
        <Write x={210} y={y + 55} p={q(t, at + 0.4, 1)} size={52}>{name}</Write>
        <Code x={210} y={y + 105} line={code} p={q(t, at + 1.4, 1)} c={DIM} size={28}/>
        <Arrow from={[760, y + 55]} to={[920, y + 55]} p={q(t, at + 2.4)} c={c}/>
        <Write x={1060} y={y + 82} p={q(t, at + 3)} size={88} anchor="middle" c={c}>{big}</Write>
        <Chalk pts={ring(1060, y + 54, 125, 56)} p={q(t, at + 3.6)} c={c}/>
      </g>;
    })}
  </>;
}

/** Pergunta com alternativas, contagem de 10 s e correção. */
function Quiz({t, L, n, question, code, options, right, why}: S & {n: number; question: string[]; code?: string[]; options: string[]; right: number; why: string[]}) {
  const pause = L[1], answer = L[2], explain = L[3];
  const left = Math.max(0, Math.ceil(answer - t));
  const counting = t >= pause && t < answer;
  const circle: Pt[] = Array.from({length: 40}, (_, i) => [1120 + 62 * Math.sin((i / 39) * Math.PI * 2), 140 - 62 * Math.cos((i / 39) * Math.PI * 2)]);
  return <>
    <Title t={t} c={Y}>pergunta {n}</Title>
    {question.map((line, i) => <Write key={i} x={90} y={170 + i * 56} p={q(t, 1.6 + i * 1.2, 1.4)} size={48}>{line}</Write>)}
    {code?.map((line, i) => <Code key={i} x={720} y={320 + i * 44} line={line} p={q(t, 2.4 + i * 0.5, 0.6)} size={25} c={B}/>)}
    {options.map((option, i) => {
      const y = 305 + i * 78, good = i === right;
      return <g key={option} opacity={t >= answer && !good ? 1 - 0.7 * ramp(t, answer, answer + 0.6) : 1}>
        <Pop t={t} at={3.6 + i * 0.4} x={130} y={y + 28}>
          <Chalk pts={box(100, y, 58, 58)} p={1} c={t >= answer && good ? G : W}/>
          <Write x={129} y={y + 43} p={1} size={44} anchor="middle">{"ABC"[i]}</Write>
          <Write x={190} y={y + 44} p={1} size={48}>{option}</Write>
        </Pop>
        {good && <Chalk pts={[[106, y + 26], [128, y + 52], [180, y - 14]]} p={q(t, answer, 0.45)} c={G} w={10}/>}
        {good && <Chalk pts={ring(300, y + 30, 235, 46)} p={q(t, answer + 0.4, 0.8)} c={G}/>}
      </g>;
    })}
    {counting && <>
      <Chalk pts={circle} p={1 - (t - pause) / (answer - pause)} c={left <= 3 ? R : Y} w={9}/>
      <g transform={`translate(1120 140) scale(${1 + 0.22 * Math.max(0, 1 - ((t - pause) % 1) * 4)}) translate(-1120 -140)`}>
        <Write x={1120} y={165} p={1} size={76} anchor="middle" c={left <= 3 ? R : W}>{left}</Write>
      </g>
      <Write x={1120} y={250} p={q(t, pause)} size={36} anchor="middle" c={DIM}>pense...</Write>
    </>}
    {why.map((line, i) => <Write key={i} x={640} y={578 + i * 50} p={q(t, explain + 0.2 + i * 1.8, 1.6)} size={44} anchor="middle" c={G}>{line}</Write>)}
  </>;
}

const solution = [
  "function maior(lista) {",
  "  let max = lista[0];",
  "  for (let i = 1; i < lista.length; i++) {",
  "    if (lista[i] > max) max = lista[i];",
  "  }",
  "  return max;",
  "}",
];
function Challenge({t, L}: S) {
  const [, think, pause, fix, visit, back, walk, cost, trap] = L;
  const vals = [3, 9, 2, 11, 5];
  const step = t < walk + 1 ? -1 : Math.min(4, Math.floor((t - walk - 1) / 1));
  const counting = t >= pause && t < fix;
  const left = Math.max(0, Math.ceil(fix - t));
  const at = [fix + 0.2, fix + 1.4, visit + 0.2, visit + 2.2, visit + 3.4, back + 0.4, back + 1];
  const active = t >= back ? 5 : t >= visit + 2.2 ? 3 : t >= visit ? 2 : t >= fix + 1.4 ? 1 : -1;
  return <>
    <Title t={t} c={Y}>desafio: o maior valor</Title>
    {vals.map((v, k) => <g key={k}>
      <Cell t={t} at={2 + k * 0.2} x={760 + k * 92} y={140} v={v} size={74}/>
      {k === step && <Chalk pts={ring(797 + k * 92, 177, 50, 50)} p={1} c={Y} w={6}/>}
    </g>)}
    <Chalk pts={box(80, 135, 640, 380)} p={q(t, 1.8)} c={DIM} w={3}/>
    {t < fix && <>
      <Code x={110} y={185} line="function maior(lista) {" p={q(t, 3)} size={26}/>
      <Code x={110} y={233} line="  // sua vez" p={q(t, 4)} size={26} c={DIM}/>
      <Code x={110} y={281} line="}" p={q(t, 4.4)} size={26}/>
      {["o que guardar?", "quando trocar?", "qual o Big O?"].map((s, i) => <Write key={s} x={780} y={330 + i * 62} p={q(t, think + 1 + i * 0.9)} size={48}>{s}</Write>)}
    </>}
    {t >= fix && solution.map((line, i) => <g key={i}>
      {i === active && t < walk && <Hatch x={95} y={158 + i * 48} w={610} h={40} p={1}/>}
      <Code x={110} y={185 + i * 48} line={line} p={q(t, at[i], 1)} size={24}/>
    </g>)}
    {counting && <Pop t={t} at={pause} x={920} y={560}>
      <Write x={920} y={590} p={1} size={120} anchor="middle" c={left <= 3 ? R : Y}>{left}s</Write>
      <Chalk pts={[[700, 615], [700 + 440 * ((fix - t) / (fix - pause)), 613]]} p={1} c={left <= 3 ? R : Y} w={12}/>
    </Pop>}
    {t >= walk && t < trap && <Write x={780} y={330} p={q(t, walk)} size={52}>max: {step < 0 ? "-" : Math.max(...vals.slice(0, step + 1))}</Write>}
    {step === 4 && t < trap && <Pop t={t} at={walk + 5.4} x={940} y={400}><Write x={940} y={420} p={1} size={58} anchor="middle" c={G}>resposta: 11</Write></Pop>}
    {t < trap && <>
      <Write x={780} y={500} p={q(t, cost + 0.2)} size={48} c={Y}>tempo: O(n)</Write>
      <Write x={780} y={560} p={q(t, cost + 3)} size={48} c={B}>memória extra: O(1)</Write>
    </>}
    {t >= trap && <>
      <Write x={780} y={320} p={q(t, trap + 0.2)} size={50} c={R}>cuidado:</Write>
      <Code x={780} y={380} line="let max = 0;" p={q(t, trap + 1)} c={R}/>
      <Chalk pts={[[772, 372], [1010, 366]]} p={q(t, trap + 2.2)} c={R} w={8}/>
      <Code x={780} y={440} line="[-8, -2, -5]" p={q(t, trap + 3)}/>
      <Write x={780} y={510} p={q(t, trap + 4.5, 1.4)} size={44} c={R}>devolveria 0 (nem existe!)</Write>
      <Write x={780} y={570} p={q(t, trap + 6.4)} size={44} c={G}>comece com lista[0]</Write>
    </>}
  </>;
}

function Final({t, L}: S) {
  return <>
    <Title t={t}>antes de rodar, pergunte</Title>
    {([["o que é o n?", Y], ["quantas operações a mais quando ele cresce?", R], ["quanta memória extra eu uso?", G]] as const).map(([text, c], i) => {
      const at = L[1] + i * 2.2;
      return <g key={text}>
        <Chalk pts={box(120, 190 + i * 105, 52, 52)} p={q(t, at, 0.4)} c={c}/>
        <Chalk pts={[[128, 215 + i * 105], [144, 236 + i * 105], [186, 180 + i * 105]]} p={q(t, at + 1, 0.4)} c={c} w={9}/>
        <Write x={220} y={233 + i * 105} p={q(t, at + 0.2, 1.2)} size={52}>{text}</Write>
      </g>;
    })}
    <Write x={640} y={555} p={q(t, L[2] + 0.5, 2.4)} size={50} anchor="middle" c={B}>errou alguma? volta no trecho dela</Write>
    <Pop t={t} at={L[2] + 5} x={640} y={620}><Write x={640} y={630} p={1} size={56} anchor="middle" c={Y}>até o próximo</Write></Pop>
  </>;
}

const regions: Record<string, React.FC<S>> = {
  abertura: Opening, ideia: Idea, constante: Constant, linear: Linear, quadratico: Quadratic, grafico: Chart, regras: Rules,
  quiz1: (p) => <Quiz {...p} n={1} question={["dois laços, um DEPOIS do outro.", "qual é o Big O?"]}
    code={["for (x of lista) somar(x);", "for (x of lista) mostrar(x);"]} options={["O(1)", "O(n)", "O(n²)"]} right={1} why={["2n operações → a constante sai → O(n)"]}/>,
  quiz2: (p) => <Quiz {...p} n={2} question={["O(n²): 1.000 itens levam 1 s.", "e com 2.000 itens?"]}
    options={["~ 1 s", "~ 2 s", "~ 4 s"]} right={2} why={["dobrou a entrada → 2² = 4 vezes (estimativa)"]}/>,
  quiz3: (p) => <Quiz {...p} n={3} question={["O(n) é SEMPRE mais rápido", "que O(n²)?"]}
    options={["verdadeiro", "falso"]} right={1} why={["Big O fala de crescimento.", "com n pequeno, o quadrático pode ganhar"]}/>,
  desafio: Challenge, final: Final,
};

// ---------- quadro e câmera ----------
const CELL_W = 1500, CELL_H = 900, COLS = 4;
const cell = (i: number): Pt => {
  const row = Math.floor(i / COLS), col = row % 2 ? COLS - 1 - (i % COLS) : i % COLS;
  return [col * CELL_W, row * CELL_H];
};
const scenes = timing.scenes;
const rows = Math.ceil(scenes.length / COLS);
// aproximações: [cena, linha, atraso, x, y, zoom]
const focus: [string, number, number, number, number, number][] = [
  ["abertura", 1, 0, 520, 350, 1.12], ["abertura", 2, 1.6, 640, 360, 1],
  ["ideia", 0, 2, 740, 320, 1.08], ["ideia", 1, 1, 560, 370, 1.08], ["ideia", 2, 1.5, 640, 380, 1.04],
  ["constante", 1, 0, 520, 330, 1.15], ["constante", 2, 0.5, 660, 350, 1], ["constante", 3, 1.2, 680, 375, 1.02],
  ["linear", 1, 0.5, 600, 320, 1.08], ["linear", 2, 0.2, 680, 370, 1.02],
  ["quadratico", 1, 0, 540, 355, 1.08], ["quadratico", 2, 0, 600, 360, 1.08], ["quadratico", 3, 0, 665, 355, 1],
  ["grafico", 2, 2.5, 680, 350, 1.03],
  ["regras", 1, 0, 620, 300, 1.08], ["regras", 2, 0, 640, 360, 1.08], ["regras", 3, 0, 640, 400, 1.06],
  ["quiz1", 1, 0, 690, 330, 1.03], ["quiz1", 2, 0, 600, 380, 1.08], ["quiz1", 3, 0, 640, 390, 1.01],
  ["quiz2", 2, 0, 600, 380, 1.08], ["quiz2", 3, 0, 640, 390, 1.01],
  ["quiz3", 2, 0, 600, 380, 1.08], ["quiz3", 3, 0, 640, 390, 1.01],
  ["desafio", 3, 0, 625, 350, 1.02], ["desafio", 6, 0, 660, 350, 1.02], ["desafio", 8, 0.5, 680, 355, 1.03],
];
const keys = [
  ...scenes.map((s, i) => {
    const [ox, oy] = cell(i);
    return {at: Math.max(0, s.start - 0.35), x: ox + 640, y: oy + 350, z: 1, move: 1.7};
  }),
  ...focus.map(([name, line, delay, x, y, z]) => {
    const i = scenes.findIndex((s) => s.id === name);
    const [ox, oy] = cell(i);
    return {at: scenes[i].start + scenes[i].lines[line] + delay, x: ox + x, y: oy + y, z, move: 1.8};
  }),
].sort((a, b) => a.at - b.at);

function camera(time: number) {
  let cam = {x: keys[0].x, y: keys[0].y, z: 1.1};
  for (const key of keys) {
    if (time < key.at) break;
    const k = ramp(time, key.at, key.at + key.move);
    const far = Math.min(1, Math.hypot(key.x - cam.x, key.y - cam.y) / CELL_W);
    cam = {
      x: cam.x + (key.x - cam.x) * k, y: cam.y + (key.y - cam.y) * k,
      z: (cam.z + (key.z - cam.z) * k) * (1 - 0.3 * far * Math.sin(Math.PI * k)),
    };
  }
  const out = ramp(time, timing.duration - 4, timing.duration - 1);
  const bw = COLS * CELL_W, bh = rows * CELL_H;
  return {
    x: cam.x + (bw / 2 - 110 - cam.x) * out + Math.sin(time * 0.33) * 7 * (1 - out),
    y: cam.y + (bh / 2 - 90 - cam.y) * out + Math.cos(time * 0.27) * 5 * (1 - out),
    z: (cam.z + Math.sin(time * 0.21) * 0.008) * Math.pow(1280 / bw / cam.z, out),
  };
}

export function BigOAula() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const cam = camera(time), before = camera(Math.max(0, time - 1 / fps));
  // desfoque de movimento proporcional à velocidade da câmera
  const speed = Math.hypot(cam.x - before.x, cam.y - before.y) * cam.z + Math.abs(cam.z - before.z) * 900;
  const blur = Math.min(4.5, Math.max(0, speed - 6) * 0.07);
  const view = {w: 1280 / cam.z, h: 720 / cam.z};
  const caption = timing.captions.find((c) => c.start <= time && time < c.end);
  const active = caption?.words.findLastIndex((w) => w.start <= time);
  return <AbsoluteFill style={{background: "#0c110f", overflow: "hidden"}}>
    <Audio src={staticFile("mix-aula.mp3")}/>
    <svg width="1280" height="720" style={{filter: blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : undefined}}
      viewBox={`${cam.x - view.w / 2} ${cam.y - view.h / 2 + 12 / cam.z} ${view.w} ${view.h}`}>
      <defs>
        <radialGradient id="po"><stop offset="0" stopColor="#dfe8dc" stopOpacity="0.045"/><stop offset="1" stopColor="#dfe8dc" stopOpacity="0"/></radialGradient>
        <pattern id="granulado" width="512" height="512" patternUnits="userSpaceOnUse"><image href={staticFile("chalk-noise.png")} width="512" height="512"/></pattern>
      </defs>
      {Array.from({length: 40}, (_, i) => {
        const x = random(`ax${i}`) * COLS * CELL_W, y = random(`ay${i}`) * rows * CELL_H;
        return <ellipse key={i} cx={x} cy={y} rx={250 + random(`aw${i}`) * 480} ry={90 + random(`ah${i}`) * 150} fill="url(#po)" transform={`rotate(${random(`ar${i}`) * 30 - 15} ${x} ${y})`}/>;
      })}
      <BoilContext.Provider value={Math.floor(frame / 9) % 3}>
        {scenes.map((scene, i) => {
          const [ox, oy] = cell(i);
          const t = time - scene.start;
          if (t < 0 || ox > cam.x + view.w / 2 || ox + CELL_W < cam.x - view.w / 2 || oy > cam.y + view.h / 2 || oy + CELL_H < cam.y - view.h / 2) return null;
          const Region = regions[scene.id];
          return <g key={scene.id} transform={`translate(${ox} ${oy})`}><Region t={Math.min(t, scene.dur)} L={scene.lines}/></g>;
        })}
      </BoilContext.Provider>
      {/* pó de giz em suspensão */}
      {Array.from({length: 26}, (_, i) => <circle key={i} fill="#e9ece2" opacity={0.1 + 0.12 * Math.sin(time * 0.7 + i)} r={1 + random(`pr${i}`) * 2.2}
        cx={cam.x + (((random(`px${i}`) + time * 0.006) % 1) - 0.5) * view.w} cy={cam.y + (((random(`py${i}`) - time * 0.01 + 40) % 1) - 0.5) * view.h}/>)}
      <rect x={cam.x - view.w} y={cam.y - view.h} width={view.w * 2} height={view.h * 2} fill="url(#granulado)" opacity={0.55}/>
    </svg>
    <AbsoluteFill style={{boxShadow: "inset 0 0 220px #000d"}}/>
    {caption && <div style={{position: "absolute", left: 0, right: 0, bottom: 24, textAlign: "center"}}>
      <span style={{display: "inline-block", padding: "6px 18px", borderRadius: 8, background: "#000000b8", font: '650 27px "Geist Variable", sans-serif', color: W}}>
        {caption.words.map((w, i) => <span key={w.start} style={{color: i === active ? Y : undefined, marginRight: i === caption.words.length - 1 ? 0 : "0.27em"}}>{w.text}</span>)}
      </span>
    </div>}
    <div style={{position: "absolute", right: 30, top: 20, font: '600 25px "Caveat Variable", cursive', color: "#e9ece266"}}>andredeomondes.dev</div>
  </AbsoluteFill>;
}
