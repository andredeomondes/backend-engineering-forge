import React from "react";
import {AbsoluteFill, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Audio} from "@remotion/media";
import roteiro from "./roteiro.json";
import timing from "./timing.json";
import "./bigo-pro.css";

const Y = "#ffd43b", W = "#f4f1e8", M = "#8ee6b0", C = "#ff6d71", B = "#8cc4ff", D = "#7d7a70";
const FPS = 24;
const OVERLAP = 10;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ramp = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
const pop = (t: number, at: number) => spring({frame: Math.max(0, (t - at) * FPS), fps: FPS, config: {damping: 15, mass: 0.7}});
const enter = (t: number, at: number, y = 24): React.CSSProperties => ({
  opacity: ramp(t, at, at + 0.35), transform: `translateY(${(1 - pop(t, at)) * y}px)`,
});

// Beats follow the narration: time (relative to the scene) of a spoken word.
const words = timing.captions.flatMap((c) => c.words);
const clean = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
function makeCue(from: number, to: number) {
  const inScene = words.filter((w) => w.start >= from && w.start < to);
  return (needle: string, fallback: number) => {
    const hit = inScene.find((w) => clean(w.text) === clean(needle));
    return hit ? hit.start - from : fallback * (to - from);
  };
}
type P = {t: number; cue: ReturnType<typeof makeCue>};

const Line = ({d, p, c = Y, w = 5}: {d: string; p: number; c?: string; w?: number}) =>
  p <= 0 ? null : <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
    pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p}/>;

const Title = ({t, children, sub}: {t: number; children: React.ReactNode; sub: string}) =>
  <div className="p-title" style={enter(t, 0.05)}><h2>{children}</h2><span>{sub}</span></div>;

const Stat = ({label, value, color = Y, style}: {label: string; value: React.ReactNode; color?: string; style?: React.CSSProperties}) =>
  <div className="p-stat" style={style}><span>{label}</span><strong style={{color}}>{value}</strong></div>;

function Paper({x, y, n, hot, o, s = 1, r = 0}: {x: number; y: number; n: number; hot?: boolean; o: number; s?: number; r?: number}) {
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={Math.min(1, o)}>
    <path d="M-45 -55 H45 V55 L34 47 L23 55 L11 47 L0 55 L-11 47 L-23 55 L-34 47 L-45 55 Z"
      fill={hot ? Y : "#262319"} stroke={hot ? Y : "#b3a67f"} strokeWidth="2.5"/>
    <text y="0" textAnchor="middle" className="p-num" style={{fill: hot ? "#1b1605" : W}}>{String(n).padStart(2, "0")}</text>
    <path d="M-27 18 H27 M-27 30 H15" stroke={hot ? "#1b160577" : "#b3a67f88"} strokeWidth="3"/>
  </g>;
}

function Hook({t, cue}: P) {
  const eight = cue("oito", 0.25), first = cue("primeiro", 0.42), all = cue("comparar", 0.6), end = cue("Hoje", 0.8);
  const n = t < eight ? 4 : 8;
  const pos = (i: number) => ({x: 290 + (i % 4) * 232, y: n === 4 ? 175 : 85 + Math.floor(i / 4) * 175});
  const pairs = Array.from({length: n}, (_, i) => Array.from({length: n - i - 1}, (_, j) => [i, i + j + 1])).flat();
  return <>
    <Title t={t} sub="uma padaria, alguns pedidos">{t < all ? <>Quantos <em>pedidos</em>?</> : <>E comparar <em>todos com todos</em>?</>}</Title>
    <svg className="p-stage" viewBox="0 0 1280 430">
      {t >= all && pairs.map(([a, b], k) => <Line key={k} c={[Y, M, B][a % 3]} w={2.5}
        d={`M${pos(a).x} ${pos(a).y} Q640 ${(pos(a).y + pos(b).y) / 2 + (a % 2 ? 70 : -70)} ${pos(b).x} ${pos(b).y}`}
        p={ramp(t, all + k * 0.06, all + 0.5 + k * 0.06)}/>)}
      {Array.from({length: n}, (_, i) => {
        const at = i < 4 ? 0.3 + i * 0.1 : eight + (i - 4) * 0.08;
        return <Paper key={i} {...pos(i)} n={i + 1} r={[-3, 2, -2, 3][i % 4]} hot={i === 0 && t >= first && t < all}
          o={ramp(t, at, at + 0.3)} s={0.7 + 0.3 * pop(t, at)}/>;
      })}
    </svg>
    {t >= end && <div className="p-banner" style={enter(t, end)}>Prever o trabalho <em>antes</em> de rodar o código</div>}
  </>;
}

function Ident({t}: P) {
  return <div className="p-ident">
    <svg viewBox="0 0 1280 460">
      <Line d="M250 90 H190 V370 H250" p={ramp(t, 0, 0.7)} w={9}/>
      <Line d="M1030 90 H1090 V370 H1030" p={ramp(t, 0, 0.7)} w={9}/>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={364 + i * 70} y={405 - 14 * pop(t, 0.7 + i * 0.07)} width="62" height="40" rx="6"
        fill={i === Math.floor(t * 6) % 8 ? Y : "#242114"} stroke={Y} strokeWidth="2" opacity={ramp(t, 0.3 + i * 0.07, 0.6 + i * 0.07)}/>)}
    </svg>
    <div><strong style={{transform: `scale(${0.7 + 0.3 * pop(t, 0.15)})`, opacity: ramp(t, 0.1, 0.4)}}>DSA</strong>
      <span style={enter(t, 0.55)}>no quadro</span></div>
  </div>;
}

function Chapter({t, n, title}: {t: number; n: number; title: string}) {
  return <div className="p-chapter">
    <b style={{opacity: 0.14 * ramp(t, 0, 0.5), transform: `translateX(${(1 - pop(t, 0)) * 200}px)`}}>0{n}</b>
    <span style={enter(t, 0.1)}>CAPÍTULO 0{n}</span>
    <h2 style={enter(t, 0.25, 50)}>{title}</h2>
    <i style={{width: 620 * ramp(t, 0.5, 1.4)}}/>
  </div>;
}

const X = (n: number) => 130 + n * 62;
function curve(f: (n: number) => number) {
  const pts: string[] = [];
  for (let n = 0; n <= 14; n += 0.25) {
    const y = 380 - f(n);
    if (y < 18) break;
    pts.push(`${X(n)} ${y}`);
  }
  return "M" + pts.join(" L");
}
function Axes({t}: {t: number}) {
  return <>
    {[290, 200, 110].map((y) => <path key={y} d={`M130 ${y} H1010`} stroke="#ffffff14" strokeDasharray="5 12"/>)}
    <Line d="M130 20 V380 H1030" c={D} w={4} p={ramp(t, 0.1, 0.9)}/>
    <text x="146" y="34" className="p-hand">operações</text><text x="900" y="420" className="p-hand">n (itens)</text>
  </>;
}

function Definition({t, cue}: P) {
  const paper = cue("papel", 0.1), count = cue("quantidade", 0.35), big = cue("Big", 0.45), grows = cue("cresce", 0.6);
  const n = Math.max(1, Math.round(ramp(t, grows - 1, grows + 3) * 12));
  return <>
    <Title t={t} sub="limite superior do crescimento">Big O: como o trabalho <em>cresce</em></Title>
    <svg className="p-stage" viewBox="0 0 1280 430">
      {t < big ? <>
        {[1, 2, 3, 4, 5, 6].map((i) => <Paper key={i} n={i} x={240 + i * 115} y={160} o={ramp(t, paper + i * 0.15, paper + 0.3 + i * 0.15)}/>)}
        <g opacity={ramp(t, count, count + 0.4)}>
          <Line d="M305 245 Q305 275 340 275 H610 Q640 275 642 300 Q644 275 674 275 H945 Q980 275 980 245" p={ramp(t, count, count + 0.8)}/>
          <text x="642" y="385" textAnchor="middle" className="p-huge" style={{fill: Y}}>n = 6</text>
        </g>
      </> : <>
        <Axes t={t - big}/>
        <Line d={curve((x) => x * 24)} p={ramp(t, grows - 1, grows + 3)} w={7}/>
        <circle cx={X(n)} cy={380 - n * 24} r="11" fill={Y} opacity={ramp(t, grows - 1, grows - 0.6)}/>
        <text x="1050" y="170" className="p-big">n = {n}</text>
        <text x="1050" y="235" className="p-big" style={{fill: Y}}>{n} ops</text>
      </>}
    </svg>
  </>;
}

function Constant({t, cue}: P) {
  const read = cue("índice", 0.35), four = cue("quatro", 0.45), big = cue("constante", 0.75);
  const grown = ramp(t, four + 0.6, four + 2.6);
  const n = Math.round(4 + grown * grown * 3996);
  return <>
    <Title t={t} sub="pedidos[0]">Acesso direto: <em>um</em> passo</Title>
    <div className="p-array">
      {[2, 4, 1, 3, 8, 5, 6, 9].map((v, i) => <div key={i} className={`p-cell ${i === 0 && t >= read ? "hot" : ""}`}
        style={enter(t, i < 4 ? 0.3 + i * 0.1 : four + i * 0.08)}><small>[{i}]</small>{v}</div>)}
      <div className="p-more" style={{opacity: ramp(grown, 0.2, 0.5)}}>…</div>
    </div>
    <div className="p-stats">
      <Stat label="pedidos na lista" value={n.toLocaleString("pt-BR")} color={W}/>
      <Stat label="acessos" value={t >= read ? 1 : 0}/>
      <Stat label="custo" value="O(1)" color={M} style={enter(t, big)}/>
    </div>
  </>;
}

function Linear({t, cue}: P) {
  const walk = cue("cursor", 0.2), double = cue("dobro", 0.5), big = cue("linear", 0.7);
  const vals = [2, 4, 1, 3, 8, 5, 6, 9];
  const n = t < double ? 4 : 8;
  const i = t < walk ? -1 : t < double ? Math.min(3, Math.floor((t - walk) / Math.max(0.35, (double - walk) / 4.5)))
    : Math.min(7, 3 + Math.floor((t - double) / 0.45));
  const total = vals.slice(0, i + 1).reduce((a, b) => a + b, 0);
  return <>
    <Title t={t} sub="somar o valor de todos os pedidos">Uma visita <em>por item</em></Title>
    <div className="p-array">{vals.slice(0, n).map((v, k) => <div key={k} className={`p-cell ${k === i ? "hot" : k < i ? "seen" : ""}`}
      style={enter(t, k < 4 ? 0.3 + k * 0.1 : double + (k - 4) * 0.12)}><small>[{k}]</small>{v}</div>)}</div>
    <div className="p-stats">
      <Stat label="total" value={total} color={W}/>
      <Stat label="visitas" value={`${i + 1} de ${n}`}/>
      <Stat label="custo" value="O(n)" color={M} style={enter(t, big)}/>
    </div>
  </>;
}

function Grid({t, cue}: P) {
  const six = cue("seis", 0.3), diag = cue("diagonal", 0.55), other = cue("outro", 0.68), quad = cue("quadrática", 0.9);
  let ord = 0;
  const lit = Math.floor(ramp(t, six, six + 2.4) * 6.01);
  return <>
    <Title t={t} sub="cada dupla uma única vez">Quando cada <em>par</em> importa</Title>
    <svg className="p-stage" viewBox="0 0 1280 430">
      {Array.from({length: 16}, (_, k) => {
        const r = Math.floor(k / 4), c = k % 4;
        const on = c > r && ++ord <= lit;
        const isDiag = c === r && t >= diag, isLow = c < r && t >= other;
        return <g key={k} opacity={ramp(t, 0.3 + k * 0.04, 0.6 + k * 0.04) * (isLow ? 0.35 : 1)}>
          <rect x={150 + c * 100} y={10 + r * 100} width="90" height="90" rx="10"
            fill={on ? Y : "#191a17"} stroke={isDiag ? C : on ? Y : "#4b4a42"} strokeWidth="3"/>
          <text x={195 + c * 100} y={64 + r * 100} textAnchor="middle" className="p-mid" style={{fill: on ? "#1b1605" : D}}>{r + 1}·{c + 1}</text>
          {isDiag && <Line d={`M${170 + c * 100} ${30 + r * 100} l50 50 m0 -50 l-50 50`} c={C} p={ramp(t, diag + r * 0.1, diag + 0.4 + r * 0.1)}/>}
        </g>;
      })}
      <text x="700" y="70" className="p-label">DUPLAS ÚNICAS (n = 4)</text>
      <text x="700" y="225" className="p-giant" style={{fill: Y}}>{Math.min(6, lit)}</text>
      <text x="700" y="300" className="p-big" opacity={ramp(t, other, other + 0.5)}>n × (n − 1) / 2</text>
      <text x="700" y="380" className="p-big" style={{fill: C}} opacity={ramp(t, quad - 0.3, quad + 0.3)}>→ O(n²)</text>
    </svg>
  </>;
}

function Growth({t, cue}: P) {
  const ten = cue("Dez", 0.02), hundred = cue("Cem", 0.2), notms = cue("milissegundos", 0.45), why = cue("prever", 0.65);
  const n = Math.round(10 + ramp(t, hundred, hundred + 2) * 90);
  return <>
    <Title t={t} sub="contagem de trabalho, não de tempo">O custo que <em>explode</em></Title>
    <svg className="p-stage" viewBox="0 0 1280 430">
      <Axes t={t}/>
      <Line d={curve(() => 14)} c={W} p={ramp(t, 0.4, 1.4)}/>
      <Line d={curve((x) => x * 17)} p={ramp(t, 1, 2.4)}/>
      <Line d={curve((x) => x * x * 4.2)} c={C} w={7} p={ramp(t, ten, hundred + 2)}/>
      <g opacity={ramp(t, 1.4, 2)}>
        <text x="1030" y="372" className="p-mid">O(1)</text>
        <text x="1015" y="148" className="p-mid" style={{fill: Y}}>O(n)</text>
        <text x={X(9.2) + 20} y="40" className="p-mid" style={{fill: C}}>O(n²)</text>
      </g>
      <g transform="translate(190 95)" opacity={ramp(t, ten, ten + 0.4)}>
        <rect x="-20" y="-45" width="330" height="170" rx="14" fill="#111310ee" stroke={C}/>
        <text className="p-label">{n} PEDIDOS</text>
        <text y="80" className="p-huge" style={{fill: C}}>{(n * (n - 1) / 2).toLocaleString("pt-BR")}</text>
        <text y="112" className="p-label">DUPLAS</text>
      </g>
    </svg>
    {t >= why ? <div className="p-banner top" style={enter(t, why)}>Big O aponta <em>onde investigar</em>. Medir ainda importa.</div>
      : t >= notms && <div className="p-banner top" style={enter(t, notms)}>Isso é contagem, <em>não</em> milissegundos</div>}
  </>;
}

const kw = /\b(function|let|const|for|of|return)\b/;
const Code = ({line}: {line: string}) => <>{line.split(new RegExp(kw, "g")).map((s, i) => i % 2 ? <em key={i}>{s}</em> : s)}</>;

function Editor({t, path, lines, at, active}: {t: number; path: string; lines: string[]; at: number[]; active?: number}) {
  const last = at.filter((a) => t >= a).length - 1;
  return <div className="p-editor" style={enter(t, 0.15)}>
    <header><i/><i/><i/><span>{path}</span></header>
    <div>{lines.map((line, i) => {
      const shown = Math.floor(ramp(t, at[i], at[i] + Math.min(0.9, line.length * 0.03)) * line.length);
      return <pre key={i} className={i === (active ?? last) ? "on" : ""}><b>{i + 1}</b><Code line={line.slice(0, shown)}/></pre>;
    })}</div>
  </div>;
}

const sumCode = ["function somar(valores) {", "  let total = 0;", "  for (const valor of valores) {", "    total += valor;", "  }", "  return total;", "}"];

function CodeScene({t, cue}: P) {
  const total = cue("total", 0.2), loop = cue("laço", 0.32), add = cue("somo", 0.45), ret = cue("devolvo", 0.55), ask = cue("Antes", 0.68);
  return <>
    <Title t={t} sub="os papéis viram um array">Do quadro ao <em>código</em></Title>
    <div className="p-split">
      <Editor t={t} path="~/dsa/demo.mjs" lines={sumCode} at={[0.4, total, loop, add, add + 0.8, ret, ret + 0.6]}/>
      <div className="p-side" style={enter(t, ask)}>
        <span>ANTES DE EXECUTAR</span><strong>[2, 4, 1, 3]</strong>
        <p>Quanto dá? <em>?</em></p><p>Quantas visitas? <em>?</em></p>
      </div>
    </div>
  </>;
}

function Trace({t, cue}: P) {
  const two = cue("dois", 0.15), six = cue("seis", 0.2), seven = cue("sete", 0.24), ten = cue("dez", 0.28), dbl = cue("dobrar", 0.55);
  const i = [two, six, seven, ten].filter((a) => t >= a).length - 1;
  const doubled = t >= dbl + 0.6;
  const vals = [2, 4, 1, 3].map((v) => doubled ? v * 2 : v);
  const total = (i < 0 ? 0 : [2, 6, 7, 10][i]) * (doubled ? 2 : 1);
  return <>
    <Title t={t} sub="acompanhe o acumulador">{doubled ? <>Resposta dobra. Custo <em>não</em>.</> : <>O total <em>não é</em> o custo</>}</Title>
    <div className="p-split">
      <Editor t={t} path="~/dsa/demo.mjs" lines={sumCode} at={sumCode.map((_, k) => k * 0.06)} active={i < 0 ? 1 : t > ten + 1.2 ? 5 : 3}/>
      <div className="p-side">
        <div className="p-mini">{vals.map((v, k) => <div key={k} className={`p-cell ${k === i && !doubled ? "hot" : k <= i ? "seen" : ""}`}>{v}</div>)}</div>
        <Stat label="total" value={total}/>
        <Stat label="visitas" value={i + 1} color={M}/>
      </div>
    </div>
  </>;
}

function Terminal({t, cue}: P) {
  const a = cue("quatro", 0.15), b = cue("oito", 0.65);
  const rows = [[4, 1, 4, 6, a], [8, 1, 8, 28, b], [16, 1, 16, 120, b + 2.5]] as const;
  return <>
    <Title t={t} sub="$ node comparar.mjs">Mesma entrada, <em>três contas</em></Title>
    <div className="p-table" style={enter(t, 0.2)}>
      <div className="head"><span>n</span><span>acesso</span><span>soma</span><span>duplas</span></div>
      {rows.map(([n, x, y, z, at]) => <div key={n} style={enter(t, at)}>
        <span>{n}</span><span style={{color: M}}>{x}<i style={{width: 8, background: M}}/></span>
        <span style={{color: Y}}>{y}<i style={{width: y * 8 * ramp(t, at, at + 0.7), background: Y}}/></span>
        <span style={{color: C}}>{z}<i style={{width: z * 3 * ramp(t, at, at + 0.9), background: C}}/></span>
      </div>)}
    </div>
  </>;
}

function Cards({t, items}: {t: number; items: {at: number; tag: string; head: string; text: string; color: string}[]}) {
  return <div className="p-cards">{items.map((c) => <div key={c.head} style={{...enter(t, c.at, 60), borderTopColor: c.color}}>
    <span style={{color: c.color}}>{c.tag}</span><strong>{c.head}</strong><p>{c.text}</p></div>)}</div>;
}

function Apply({t, cue}: P) {
  return <><Title t={t} sub="no backend">Qual é a <em>pergunta</em>?</Title><Cards t={t} items={[
    {at: Math.min(cue("agregar", 0.2), 1.5), tag: "O(n)", head: "Somar pedidos", text: "Relatório de valores: uma visita por pedido", color: Y},
    {at: cue("auditar", 0.45), tag: "O(n²)", head: "Comparar pares", text: "Auditar cada combinação: há motivo para olhar os pares", color: C},
    {at: cue("identificador", 0.7), tag: "investigue", head: "Achar repetido", text: "Ainda faz sentido comparar cada par?", color: M},
  ]}/></>;
}

function Memory({t, cue}: P) {
  const acc = cue("acumulador", 0.3), copy = cue("cópia", 0.55);
  const sides = [["SOMA · um acumulador", 120, M, acc, 1, "O(1) extra"], ["CÓPIA · um array novo", 720, C, copy, 6, "O(n) extra"]] as const;
  return <>
    <Title t={t} sub="além da entrada original">Tempo e memória: <em>duas contas</em></Title>
    <svg className="p-stage" viewBox="0 0 1280 430">
      {sides.map(([name, x, color, at, boxes, big]) => <g key={name} transform={`translate(${x} 0)`} opacity={ramp(t, 0.4, 0.9)}>
        <text y="30" className="p-label">{name}</text>
        {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={k * 72} y="60" width="62" height="62" rx="8" fill="#22221c" stroke={D} strokeWidth="2"/>)}
        <text y="170" className="p-hand">memória extra:</text>
        {Array.from({length: boxes}, (_, k) => <rect key={k} x={k * 72} y="195" width="62" height="62" rx="8" fill={color}
          opacity={ramp(t, at + k * 0.18, at + 0.25 + k * 0.18)}/>)}
        <text y="370" className="p-huge" style={{fill: color}} opacity={ramp(t, at + 0.6, at + 1.1)}>{big}</text>
      </g>)}
      <path d="M640 20 V400" stroke="#ffffff22" strokeWidth="2"/>
    </svg>
  </>;
}

function Limits({t, cue}: P) {
  return <><Title t={t} sub="mesmo diagnóstico, respostas diferentes">Big O <em>×</em> benchmark</Title><Cards t={t} items={[
    {at: cue("Máquina", 0.02), tag: "benchmark", head: "Quanto demorou", text: "Depende de máquina, runtime e tamanho dos dados", color: B},
    {at: cue("crescimento", 0.3), tag: "Big O", head: "Como cresce", text: "Crescimento melhor ainda pode perder em entrada pequena", color: Y},
    {at: cue("comparar", 0.5), tag: "método", head: "Compare direito", text: "Mesmos dados, repita e informe o ambiente", color: M},
  ]}/></>;
}

function Challenge({t, cue}: P) {
  const keep = cue("guarda", 0.35), draw = cue("Desenha", 0.6), pause = cue("pausar", 0.9);
  const vals = [3, 9, 2, 11, 5];
  const i = t < draw ? -1 : Math.min(4, Math.floor((t - draw) / 0.9));
  return <>
    <Title t={t} sub="findMax · exercício no GitHub">Sua vez: o <em>maior</em> valor</Title>
    <div className="p-split">
      <Editor t={t} path="~/backend-engineering-forge" at={[0.4, 1.2, 2, 2.6, 3, keep]}
        lines={["$ cd /unidade/dsa/dsa-01/findMax", "$ ide", "function findMax(valores) {", "  // Sua tentativa", "}", "$ test"]}/>
      <div className="p-side">
        <div className="p-mini">{vals.map((v, k) => <div key={k} className={`p-cell ${k === i ? "hot" : k < i ? "seen" : ""}`}>{v}</div>)}</div>
        <Stat label="maior até agora" value={i < 0 ? "?" : Math.max(...vals.slice(0, i + 1))}/>
        {t >= pause && <div className="p-pause" style={enter(t, pause)}>❚❚ pause e tente</div>}
      </div>
    </div>
    <div className="p-url">github.com/andredeomondes/backend-engineering-forge</div>
  </>;
}

function Tests({t, cue}: P) {
  return <><Title t={t} sub="onde o código quebra">Teste a <em>fronteira</em></Title><Cards t={t} items={[
    {at: cue("único", 0.1), tag: "um elemento", head: "[7]", text: "Devolve o próprio 7?", color: Y},
    {at: cue("negativos", 0.25), tag: "só negativos", head: "[-8, -2, -5]", text: "Começou com zero? Aqui o erro aparece", color: C},
    {at: cue("vazia", 0.65), tag: "lista vazia", head: "[ ]", text: "O que o enunciado promete?", color: M},
  ]}/></>;
}

function Recap({t, cue}: P) {
  const next = cue("próximo", 0.7);
  return <>
    <Title t={t} sub="três perguntas antes de rodar">Faça a <em>previsão</em></Title>
    <Cards t={t} items={[
      {at: 0.5, tag: "01", head: "Entrada", text: "O que n representa?", color: Y},
      {at: 0.9, tag: "02", head: "Tempo", text: "Que trabalho cresce?", color: C},
      {at: 1.3, tag: "03", head: "Memória", text: "O que fica guardado?", color: M},
    ]}/>
    {t >= next && <div className="p-banner low" style={enter(t, next)}>Próximo episódio: a <em>estrutura</em> muda o que fica rápido</div>}
  </>;
}

const scenes: Record<string, React.FC<P>> = {
  hook: Hook, ident: Ident, definition: Definition, constant: Constant, linear: Linear, grid: Grid, growth: Growth,
  code: CodeScene, trace: Trace, terminal: Terminal, apply: Apply, memory: Memory, limits: Limits,
  challenge: Challenge, tests: Tests, recap: Recap,
};

function Shot({index}: {index: number}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mark = timing.scenes[index], scene = roteiro[index];
  const t = frame / fps, d = mark.frames / FPS;
  const from = mark.start / FPS;
  const cue = makeCue(from, from + d);
  const chapter = scene.visual.startsWith("chapter-") ? Number(scene.visual.slice(-1)) : 0;
  const Body = scenes[scene.visual];
  const inP = index === 0 ? 1 : ramp(frame, 0, OVERLAP);
  const wipe = chapter || scene.visual === "ident";
  return <AbsoluteFill className="p-shot" style={wipe ? {clipPath: `inset(0 ${(1 - inP) * 100}% 0 0)`} : {opacity: inP}}>
    <div className="p-camera" style={{transform: `scale(${1 + 0.025 * Math.min(1, t / d)})`}}>
      {chapter ? <Chapter t={t} n={chapter} title={scene.title}/> : <Body t={t} cue={cue}/>}
    </div>
  </AbsoluteFill>;
}

export function BigOPro() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const time = frame / fps;
  const caption = timing.captions.find((c) => c.start <= time && time < c.end);
  const active = caption?.words.findLastIndex((w) => w.start <= time);
  const index = Math.max(0, timing.scenes.findLastIndex((s) => s.start <= frame));
  const section = roteiro[index].section;
  return <AbsoluteFill className="p-film">
    <Audio src={staticFile("mix.mp3")}/>
    {timing.scenes.map((s, i) => <Sequence key={roteiro[i].visual} from={s.start} name={roteiro[i].visual}
      durationInFrames={s.frames + (i < timing.scenes.length - 1 ? OVERLAP : 0)}><Shot index={i}/></Sequence>)}
    {section !== "VINHETA" && <div className="p-hud"><b>BIG O</b><span>{section}</span></div>}
    <div className="p-mark">andredeomondes.dev</div>
    {caption && <div className="p-caption"><span>{caption.words.map((w, i) =>
      <i key={w.start} className={i === active ? "on" : ""}>{w.text}</i>)}</span></div>}
    <div className="p-progress" style={{width: `${(frame / durationInFrames) * 100}%`}}/>
  </AbsoluteFill>;
}
