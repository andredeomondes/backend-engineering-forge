import React from "react";
import {AbsoluteFill, Composition, Easing, Img, Sequence, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Audio} from "@remotion/media";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/geist";
import "@fontsource-variable/caveat";
import roteiro from "./roteiro.json";
import timing from "./timing.json";
import binaryScenes from "./binary-scenes.json";
import binaryTiming from "./binary-timing.json";
import binaryMotion from "./binary-motion.json";
import "./video.css";
import {BigOPro} from "./bigo-pro";
import {BigOBoard} from "./bigo-board";
import {BigOAula} from "./bigo-aula";
import aula from "./aula-timing.json";

const yellow = "#ffd43b";
const chalk = "#eeeae1";
const amber = "#ff9f1c";
const coral = "#ff6d71";
const mint = "#a8e6b9";
const sourceFps = 24;
const editFps = 12;
const transitionFrames = 14;
const ease = Easing.out(Easing.cubic);
const range = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const grow = (value: number, from: number, until: number) => interpolate(value, [from, until], [0, 1], {...range, easing: ease});
type Scene = typeof roteiro[number];

function Stroke({d, progress, color = yellow, width = 4}: {d: string; progress: number; color?: string; width?: number}) {
  return <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} strokeWidth={width * 1.9} opacity={0.14} transform="translate(1.2 -0.5)"
      pathLength={1} strokeDasharray="1" strokeDashoffset={1 - progress}/>
    <path d={d} strokeWidth={width * 0.91} opacity={0.92}
      pathLength={1} strokeDasharray="1" strokeDashoffset={1 - progress}/>
    <path d={d} strokeWidth={width * 0.43} opacity={0.27} transform="translate(-1.5 1.4)"
      pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.max(0, progress - 0.015)}/>
  </g>;
}

const arrayIndex = [0, 1, 2, 3];

function SeriesIdent({progress}: {progress: number}) {
  const mark = grow(progress, 0.05, 0.64);
  const lettering = grow(progress, 0.21, 0.49);
  const orbit = grow(progress, 0.12, 0.62);
  return <div className="series-ident" aria-label="DSA no quadro">
    <svg viewBox="0 0 1000 410" aria-hidden="true">
      <g className="ident-grid" opacity={grow(progress, 0.07, 0.3) * 0.75}>
        {[55, 95, 135, 175, 215, 255, 295, 335].map((y) =>
          <path key={y} d={`M42 ${y} H958`} stroke="#f4f4f119" strokeDasharray="2 12"/>)}
      </g>
      <g transform={`translate(${59 - 30 * orbit} ${44 - 20 * orbit})`}>
        <Stroke d="M198 39 Q162 30 130 43 L115 287 Q158 302 190 288" progress={mark} width={4}/>
        <Stroke d="M848 43 Q884 31 906 44 L916 284 Q885 306 845 289" progress={mark} width={4}/>
        <Stroke d="M189 251 Q346 273 539 258 T806 257" progress={grow(progress, 0.42, 0.72)} color={chalk} width={3}/>
        <Stroke d="M240 261 Q450 282 688 270" progress={grow(progress, 0.56, 0.81)} color={amber} width={2}/>
      </g>
      <g transform={`translate(802 ${307 - 18 * orbit}) rotate(-8)`} opacity={grow(progress, 0.32, 0.53)}>
        <Stroke d="M-4 34 L51 -27 L82 14 M51 -27 L112 -1" progress={grow(progress, 0.25, 0.63)} color={chalk} width={2.8}/>
        {[[-4, 34], [51, -27], [82, 14], [112, -1]].map(([x, y], index) =>
          <circle key={x} cx={x} cy={y} r={5 + 3 * Math.sin(Math.PI * grow(progress, 0.37 + index * 0.03, 0.57 + index * 0.03))}
            fill={index === 1 ? yellow : chalk}/>)}
      </g>
      {arrayIndex.map((index) => {
        const pop = grow(progress, 0.11 + index * 0.04, 0.25 + index * 0.04);
        return <g key={index} transform={`translate(${48 + index * 44} ${328 + 29 * (1 - pop)})`} opacity={pop}>
          <rect width="35" height="29" rx="4" fill={index === 1 ? yellow : "#221f16"} stroke={yellow}/>
          <text x="17.5" y="20" textAnchor="middle" fill={index === 1 ? "#19160a" : chalk} fontSize="13">{index}</text>
        </g>;
      })}
    </svg>
    <div className="ident-type" style={{opacity: lettering, transform: `translateY(${30 * (1 - lettering)}px) scale(${0.94 + 0.06 * lettering})`}}>
      <strong>DSA</strong><span>no quadro</span>
    </div>
  </div>;
}

const chapterMotion = [
  {
    icon: ["M52 36 Q39 92 44 177 Q118 191 240 183", "M45 172 Q108 154 219 129", "M47 174 C128 173 182 102 222 63"],
    accent: "M198 74 L224 60 L227 86",
  },
  {
    icon: ["M129 57 L65 105 L128 152", "M172 57 L234 105 L172 152", "M157 42 Q148 104 141 168"],
    accent: "M71 185 H228",
  },
  {
    icon: ["M73 63 Q144 52 221 62 L224 174 Q145 182 71 173 Z", "M116 59 V43 H180 V58", "M107 120 L133 148 L189 94"],
    accent: "M194 152 L202 162 L217 138",
  },
  {
    icon: ["M68 52 H226 V181 H68 Z", "M105 82 L129 106 L105 131", "M152 136 H196"],
    accent: "M98 171 Q158 185 212 169",
  },
];

function ChapterIdent({number, title, progress}: {number: number; title: string; progress: number}) {
  const art = chapterMotion[number - 1];
  const reveal = grow(progress, 0.04, 0.37);
  const rings = grow(progress, 0.02, 0.61);
  return <div className="chapter-ident">
    <div className="chapter-copy" style={{opacity: reveal, transform: `translateX(${-35 * (1 - reveal)}px)`}}>
      <span>CAPÍTULO {String(number).padStart(2, "0")}</span>
      <h2>{title}</h2>
      <svg viewBox="0 0 410 23" aria-hidden="true">
        <Stroke d="M5 14 Q181 -2 399 13 M15 17 Q194 6 358 15" progress={grow(progress, 0.23, 0.71)} width={2.5}/>
      </svg>
    </div>
    <svg className="chapter-icon" viewBox="0 0 300 230" aria-hidden="true">
      <g transform={`translate(150 114) scale(${0.78 + rings * 0.22}) translate(-150 -114)`} opacity={rings}>
        <path d="M141 15 A99 99 0 1 1 53 152 A99 99 0 0 1 141 15 Z" stroke="#ffd45b54" strokeWidth="1.6"
          fill="none" strokeDasharray="2 9"/>
        <Stroke d="M16 32 L24 31 L23 23 M272 195 L281 195 L280 204 M279 29 L278 21 L272 21"
          progress={grow(progress, 0.16, 0.52)} color={amber} width={2.8}/>
        {art.icon.map((path, index) => <Stroke key={path} d={path} width={4.7}
          color={index === art.icon.length - 1 ? yellow : chalk}
          progress={grow(progress, 0.11 + index * 0.095, 0.34 + index * 0.095)}/>)}
        <Stroke d={art.accent} width={3} color={amber} progress={grow(progress, 0.48, 0.73)}/>
      </g>
    </svg>
  </div>;
}

function OrderCounter({progress}: {progress: number}) {
  const expanded = progress >= 0.42;
  return <div className="hook">
    <div className="hook-main">Big<span> O</span><small>ESTRUTURAS DE DADOS E ALGORITMOS</small></div>
    <svg viewBox="0 0 500 300" aria-hidden="true">
      <text x="28" y="42" className="hand">pedidos no balcão</text>
      {Array.from({length: expanded ? 8 : 4}, (_, index) => {
        const pop = grow(progress, index < 4 ? 0.04 + index * 0.013 : 0.43 + (index - 4) * 0.023,
          index < 4 ? 0.14 + index * 0.013 : 0.53 + (index - 4) * 0.023);
        const tilt = [-3, 2.3, -2.6, 2.8][index % 4];
        const x = 34 + (index % 4) * 101;
        const y = (index >= 4 ? 166 : 65) + 23 * (1 - pop);
        return <g key={index} transform={`translate(${x} ${y}) rotate(${tilt})`} opacity={pop}>
          <path d="M0 2 Q30 -3 65 2 L65 72 L58 68 L50 73 L41 68 L33 72 L25 68 L17 73 L8 68 L0 72 Z"
            fill={index === 0 ? "#504015" : "#25221a"} stroke={index === 0 ? yellow : "#a79b79"} strokeWidth={2}/>
          <text x="32" y="33" textAnchor="middle" fill={chalk}>{String(index + 1).padStart(2, "0")}</text>
          <path d="M13 45 H52 M13 52 H43" stroke="#cabf9f81" strokeWidth="1.5"/>
        </g>;
      })}
      <Stroke d="M24 251 Q217 270 430 247" progress={grow(progress, 0.2, 0.58)} color={chalk} width={3}/>
      <text x="103" y="292" className="hand" style={{opacity: grow(progress, 0.52, 0.73)}}>dobrou a lista. e o trabalho?</text>
    </svg>
  </div>;
}

function SeriesGraph({progress, annotate}: {progress: number; annotate: boolean}) {
  return <div className="chalkboard"><svg viewBox="0 0 900 350" className="graph" aria-hidden="true">
    {[76, 131, 186, 241].map((y) => <path key={y} d={`M90 ${y} H820`} stroke="#eeeeee18" strokeDasharray="5 11"/>)}
    <Stroke d="M92 44 Q86 142 92 234 L91 295 Q293 297 431 293 T831 296" progress={grow(progress, 0.015, 0.13)} color="#b9afa1" width={2.2}/>
    <text x="89" y="32" className="hand">operações</text><text x="806" y="332" className="hand">n</text>
    <Stroke d="M93 276 Q159 274 218 276 T415 276 T596 275 L702 277" progress={grow(progress, 0.06, 0.27)} color={chalk}/>
    <Stroke d="M93 281 Q256 249 420 219 T707 158" progress={grow(progress, 0.2, 0.47)} color={yellow}/>
    <Stroke d="M93 286 C390 282 565 218 703 71" progress={grow(progress, 0.37, 0.68)} color={amber}/>
    <text x="724" y="282" style={{opacity: grow(progress, 0.22, 0.34)}}>O(1)</text>
    <text x="724" y="164" fill={yellow} style={{opacity: grow(progress, 0.39, 0.52)}}>O(n)</text>
    <text x="724" y="76" fill={amber} style={{opacity: grow(progress, 0.61, 0.73)}}>O(n²)</text>
    {annotate && <g><Stroke d="M718 51 Q770 34 816 58 Q851 87 786 100 Q710 105 711 66" progress={grow(progress, 0.71, 0.9)} color={chalk} width={2.5}/>
      <text x="330" y="112" className="hand" style={{opacity: grow(progress, 0.66, 0.79)}}>4.950 duplas para n = 100</text>
      <Stroke d="M630 92 Q656 82 683 89 M672 80 L686 90 L673 96" progress={grow(progress, 0.78, 0.93)} color={chalk} width={2}/>
    </g>}
  </svg></div>;
}

function Cells({mode, progress}: {mode: "constant" | "linear" | "trace"; progress: number}) {
  const values = [2, 4, 1, 3, 8, 5, 6, 9];
  const totals = [0, 2, 6, 7, 10];
  const visible = mode === "trace" ? 4 : progress < 0.49 ? 4 : 8;
  const cursor = mode === "constant" ? 0 : Math.min(visible - 1, Math.max(0, Math.floor(progress * 16) - (visible === 8 ? 8 : 0)));
  const count = mode === "trace" ? Math.min(4, Math.floor(progress * 5)) : mode === "constant" ? 1 : cursor + 1;
  const step = mode === "constant" ? progress * 2 : progress * 16;
  const pulse = Math.max(0, 1 - (step % 1) * 4);
  return <div className="workspace">
    <div className="terminal-label"><span>pedidos[]</span><span>n = {visible}</span></div>
    <div className="cells">
      {values.slice(0, visible).map((value, index) => <div key={index} className={`cell ${index === cursor ? "active" : index < cursor ? "visited" : ""}`}
        style={{
          opacity: grow(progress, 0.03 + index * 0.016, 0.13 + index * 0.016),
          transform: index === cursor ? `translateY(${-8 * pulse}px) scale(${1 + 0.035 * pulse})` : undefined,
        }}><small>[{index}]</small>{value}</div>)}
    </div>
    <div className="cell-footer">
      <div><span>{mode === "trace" ? "ACUMULADOR" : "VISITAS"}</span><strong>{mode === "trace" ? totals[count] : count}</strong></div>
      <div><span>{mode === "trace" ? "VISITAS" : "TEMPO"}</span><strong>{mode === "trace" ? count : mode === "constant" ? "O(1)" : "O(n)"}</strong></div>
    </div>
  </div>;
}

function PairGrid({progress, elapsed}: {progress: number; elapsed?: number}) {
  if (elapsed !== undefined) return <HandshakeBoard elapsed={elapsed}/>;
  const max = Math.min(6, Math.floor(progress * 8));
  let ordinal = 0;
  return <div className="pair-stage chalkboard">
    <svg viewBox="0 0 395 310" aria-hidden="true">
      {Array.from({length: 16}, (_, index) => {
        const row = Math.floor(index / 4), col = index % 4;
        const chosen = col > row && ++ordinal <= max;
        return <g key={index}><rect x={54 + col * 68} y={33 + row * 64} width="58" height="54" rx="5"
          fill={chosen ? yellow : "#18191a"} opacity={col < row ? 0.38 : 1} stroke={col === row ? "#74716c" : "#41403b"}/>
          <text x={83 + col * 68} y={67 + row * 64} textAnchor="middle" fill={chosen ? "#14131b" : "#9aa99f"}>{row + 1},{col + 1}</text></g>;
      })}
      <Stroke d="M55 34 Q153 134 317 269" progress={grow(progress, 0.48, 0.75)} color="#78857a" width={2.5}/>
    </svg>
    <div className="pair-note"><span>DUPLAS ÚNICAS</span><strong>{max}</strong><span className="hand">n × (n − 1) / 2</span></div>
  </div>;
}

function HandshakeBoard({elapsed}: {elapsed: number}) {
  const expanding = elapsed >= 16.15 && elapsed < 22.2;
  const size = expanding ? 8 : 4;
  const positions = Array.from({length: size}, (_, index) => {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / size;
    return {x: 327 + 171 * Math.cos(angle), y: 227 + 146 * Math.sin(angle)};
  });
  const beats = expanding ? [16.45, 16.72, 17, 17.28, 17.56, 17.84, 18.12] : [7, 9.58, 12.25];
  let count = 0;
  const paths = positions.flatMap((a, row) => positions.slice(row + 1).map((b, col) => {
    const age = elapsed - beats[row] - col * (expanding ? .036 : .13);
    if (age >= .22) count++;
    return <Stroke key={`${row}-${col}`} color={[yellow, mint, "#90c5fc"][row % 3]}
      d={`M${a.x} ${a.y} Q${(a.x + b.x) / 2 + 12} ${(a.y + b.y) / 2 - 8} ${b.x} ${b.y}`}
      progress={grow(age, 0, .29)} width={expanding ? 1.7 : 3.7}/>;
  }));
  const revealGrid = grow(elapsed, 23.7, 24.65);
  return <svg className="handshake-board" viewBox="0 0 1100 465" aria-hidden="true">
    <text x="66" y="38" className="hand">cada dupla se cumprimenta uma vez</text>
    <g opacity={1 - revealGrid * .67}>
      {paths}
      {positions.map(({x, y}, index) => <g key={index} opacity={grow(elapsed, 2 + index * .12, 2.58 + index * .12)}>
        <circle cx={x} cy={y} r={expanding ? 16 : 24} fill="#1d241d" stroke={mint} strokeWidth="2.5"/>
        <text x={x} y={y + 7} textAnchor="middle" fill={mint}>{index + 1}</text>
      </g>)}
    </g>
    <g transform="translate(622 33)" opacity={1 - revealGrid}>
      <text y="110" fill={chalk}>{size} pessoas</text>
      <text y="215" className="handshake-count" fill={yellow}>{count}</text>
      <text y="252" className="hand">apertos de mão</text>
      <Stroke d="M0 266 Q119 274 258 263" progress={grow(elapsed, 7, 8)} width={3}/>
    </g>
    <g opacity={revealGrid} transform="translate(660 48)">
      {Array.from({length: 16}, (_, index) => {
        const row = Math.floor(index / 4), col = index % 4;
        const x = col * 59, y = row * 58;
        const tone = col > row ? mint : col === row ? coral : "#817d71";
        return <g key={index} opacity={grow(elapsed, 24 + index * .065, 24.44 + index * .065)}>
          <rect x={x} y={y} width="48" height="48" rx="3" fill={col > row ? "#a8e6b924" : "#1b1e1a"} stroke={tone}/>
          <text x={x + 24} y={y + 30} textAnchor="middle" fill={tone}>{row + 1},{col + 1}</text>
          {col === row && <Stroke d={`M${x + 4} ${y + 5} l39 36 m-38 0 l38 -36`} color={coral} width={2} progress={grow(elapsed, 24.95 + row * .12, 25.65 + row * .12)}/>}
        </g>;
      })}
      <Stroke d="M0 12 L188 200" color={coral} width={2.5} progress={grow(elapsed, 24.4, 25.8)}/>
      <text x="0" y="285" className="hand" style={{fill: mint}} opacity={grow(elapsed, 29, 30.2)}>só uma metade conta</text>
      <text x="0" y="335" fill={yellow} opacity={grow(elapsed, 32.2, 33.5)}>n × (n − 1) / 2</text>
    </g>
  </svg>;
}

function Terminal({lines, progress, path}: {lines: string[]; progress: number; path: string}) {
  const active = Math.min(lines.length - 1, Math.floor(Math.max(0, progress - 0.03) / 0.085));
  return <div className="workspace terminal">
    <div className="terminal-label"><span>◌ ◌ ◌</span><span>{path}</span></div>
    <div className="terminal-code">{lines.map((line, index) =>
      <div key={line + index} className={`code-line ${line.startsWith("$") ? "prompt-line" : ""} ${index === active ? "current-line" : ""}`}
        style={{opacity: grow(progress, 0.03 + index * 0.085, 0.12 + index * 0.085), transform: `translateX(${10 * (1 - grow(progress, 0.03 + index * 0.085, 0.12 + index * 0.085))}px)`}}>
        {line || "\u00a0"}
        {index === active && <b className="code-cursor" style={{opacity: Math.sin(progress * 52) >= 0 ? 0.8 : 0.22}}/>}
      </div>)}</div>
  </div>;
}

function Notes({notes, progress}: {notes: [string, string][]; progress: number}) {
  return <div className="notes">{notes.map(([label, detail], index) => {
    const amount = grow(progress, 0.06 + index * 0.18, 0.23 + index * 0.18);
    return <div key={label} className="note" style={{opacity: amount, transform: `translateY(${15 * (1 - amount)}px)`}}>
      <span>~/0{index + 1}</span><strong>{label}</strong><p>{detail}</p>
    </div>;
  })}</div>;
}

function RangeBoard({opening, elapsed}: {opening?: boolean; elapsed: number}) {
  const {guesses} = binaryMotion;
  const step = opening ? 0 : guesses.findLastIndex(({at}) => elapsed >= at);
  const {left, right, guess, hint, at, answerAt} = guesses[step];
  const response = elapsed - (opening ? binaryMotion.openingAnswer : answerAt);
  const guessAge = elapsed - (opening ? binaryMotion.openingGuess : at);
  const entry = grow(guessAge, 0, .32);
  const draw = grow(response, 0, .41);
  const correct = hint === "acertou";
  const higher = hint === "é maior";
  const nextLeft = correct ? guess : higher ? guess + 1 : left;
  const nextRight = correct ? guess : higher ? right : guess - 1;
  const cutStart = higher ? left : guess;
  const cutEnd = higher ? guess : right;
  const settleCamera = grow(Math.max(0, response), .26, 1.3) * (1 - grow(response, 1.6, 2.9));
  const x = (n: number) => 115 + (n - 1) * 9.6;
  const a = x(cutStart) - 12;
  const b = x(cutEnd) + 12;
  const hatchCount = Math.max(2, Math.ceil((b - a) / 28));
  const marker = x(guess);
  const current = response >= 0 ? nextRight - nextLeft + 1 : right - left + 1;
  const countSlide = response < 0 ? 1 : grow(response, 0, .38);
  const zoom = 1 + .07 * entry + .17 * settleCamera;
  const cameraShift = (590 - x((nextLeft + nextRight) / 2)) * settleCamera * .33;
  const tone = correct && response >= 0 ? mint : yellow;
  const question = opening ? grow(elapsed, binaryMotion.openingQuestion, binaryMotion.openingQuestion + .55) : 0;
  return <svg className="range-canvas" viewBox="0 0 1180 500" aria-hidden="true">
    {!opening && response >= 0 && countSlide < 1 && <text x="85" y={59 - 18 * countSlide} className="hand range-hand" opacity={1 - countSlide}>{right - left + 1} candidatos</text>}
    <text x="85" y={59 + 16 * (1 - countSlide)} className="hand range-hand" opacity={countSlide}>{opening ? "escolha um número" : `${current} ${current === 1 ? "candidato" : "candidatos"}`}</text>
    <Stroke d="M85 69 Q173 77 286 67" color={mint} width={3} progress={grow(elapsed, .25, 1.1) * countSlide}/>
    <text x={1095 + (opening ? 0 : 14 * (1 - entry))} y="57" textAnchor="end" fill={yellow} opacity={opening ? 1 : entry}>{opening ? "01 – 100" : `palpite ${step + 1}`}</text>
    <g transform={`translate(${590 + cameraShift} 236) scale(${zoom}) translate(-590 -236)`}>
      <Stroke d="M115 240 Q590 243 1065 240" color="#a9a99c" width={2.6} progress={grow(elapsed, 0, .58)}/>
      {Array.from({length: 21}, (_, i) => <path key={i} d={`M${115 + i * 47.52} 232 v18`} stroke="#a19789" strokeWidth="1.35" opacity={grow(elapsed, i * .023, .45 + i * .023)}/>)}
      {!correct && response >= 0 && <g opacity={(1 - .55 * grow(response, .73, 1.8)) * (.72 + .28 * Math.cos(Math.PI * Math.min(response, .66) / .33) ** 2)}>
        <path d={`M${a} 207 L${b} 205 L${b - 2} 270 L${a + 3} 266Z`} fill="#ff525523" opacity={draw}/>
        <Stroke d={`M${a} 207 Q${(a + b) / 2} 203 ${b} 205 L${b - 2} 270 Q${(a + b) / 2} 264 ${a + 3} 266 Z`} color={coral} progress={draw}/>
        {Array.from({length: hatchCount}, (_, index) => {
          const start = a + (index + .35) / hatchCount * (b - a);
          return <Stroke key={index} d={`M${start} 263 l${Math.min(13, b - start)} -48`} color={coral} width={1.75} progress={grow(response, .045 + index * .012, .2 + index * .012)}/>;
        })}
      </g>}
      <Stroke d={`M${x(left) + (x(nextLeft) - x(left)) * draw} 240 H${x(right) + (x(nextRight) - x(right)) * draw + 1}`} color={tone} width={7} progress={opening ? grow(elapsed, .6, 2) : entry}/>
      {draw > 0 && <Stroke d={`M${x(nextLeft)} 256 v20 H${x(nextRight) + 2} v-20`} color={mint} width={2.8} progress={draw}/>}
      <g transform={`translate(${marker} ${232 - 9 * (1 - entry)})`} opacity={entry}>
        <circle cy="8" r="11" fill="#1a1a13" stroke={tone} strokeWidth="4"/>
        <circle cy="8" r={11 + 34 * grow(guessAge, 0, .54)} fill="none" stroke={tone} strokeWidth="2" opacity={1 - grow(guessAge, .02, .6)}/>
        <text textAnchor="middle" y="-54" className="range-guess" fill={tone}>{guess}</text>
      </g>
      <text x="115" y="307" textAnchor="middle">1</text><text x="1065" y="307" textAnchor="middle">100</text>
    </g>
    {response >= 0 && <g opacity={grow(response, 0, .22) * (1 - question)} transform={`translate(0 ${9 * (1 - draw)})`}>
      <text x="590" y="372" className="hand range-result" textAnchor="middle" style={{fill: correct ? mint : chalk}}>{hint}</text>
      <Stroke d="M514 382 Q592 394 667 383" color={correct ? mint : coral} progress={draw} width={3.2}/>
      {!correct && <text x="590" y={420 + 8 * (1 - draw)} textAnchor="middle" fill={mint} opacity={grow(response, .11, .46)}>{nextLeft}–{nextRight} continuam</text>}
    </g>}
    {opening && <g opacity={question}>
      <text x="590" y="383" className="hand range-result" textAnchor="middle" style={{fill: yellow}}>em até 7 palpites?</text>
      <Stroke d="M343 398 Q572 414 829 390 M817 381 L831 390 L822 401" color={yellow} width={3} progress={question}/>
      <text x="590" y="452" className="hand" textAnchor="middle" style={{fill: mint}} opacity={grow(elapsed, 18.5, 19.3)}>e se fosse o ID de um pedido?</text>
    </g>}
    {!opening && guesses.slice(0, step + 1).map((item, index) => <g key={item.guess} opacity={index === step ? entry : .55}>
      <text x={400 + index * 76} y="477" textAnchor="middle" fill={index === step ? tone : chalk}>{item.guess}</text>
      {index === step && <Stroke d={`M${377 + index * 76} 487 q25 5 46 0`} color={tone} width={2} progress={entry}/>}
    </g>)}
  </svg>;
}

function Comparison({progress, big}: {progress: number; big: boolean}) {
  const labels = big ? ["1.000.000", "20"] : ["100", "7"];
  return <div className="chalkboard comparison" aria-label="Comparação no pior caso">
    <div className="comparison-label">PIOR CASO · {big ? "POSIÇÕES CONSULTADAS" : "PALPITES"}</div>
    {["Em ordem", "Busca binária"].map((label, index) => {
      const reveal = grow(progress, .07 + index * .20, .24 + index * .20);
      return <div className="comparison-row" key={label} style={{opacity: reveal}}>
        <span>{label}</span><div><i style={{width: index === 1 && big ? `${3 * reveal}px` : `${(index === 0 ? 100 : 7) * reveal}%`, background: index === 0 ? coral : mint}}/></div>
        <strong>{labels[index]}</strong>
      </div>;
    })}
  </div>;
}

const growthSamples = [
  {label: "O(1)", path: "M105 300 Q365 296 718 299", y: 306, color: "#eeeae1"},
  {label: "O(log n)", path: "M105 298 C178 270 404 263 718 259", y: 265, color: mint},
  {label: "O(n)", path: "M105 302 L718 210", y: 217, color: "#f7d673"},
  {label: "O(n log n)", path: "M105 303 C302 294 530 217 718 141", y: 148, color: "#90c5fc"},
  {label: "O(n²)", path: "M105 304 C414 298 615 186 718 53", y: 61, color: coral},
];

function GrowthBoard({progress}: {progress: number}) {
  return <div className="chalkboard binary-board"><svg viewBox="0 0 1000 360" aria-hidden="true">
    <text x="108" y="29" className="hand">crescimento do trabalho</text>
    <text x="820" y="340" className="hand">tamanho da entrada</text>
    <Stroke d="M101 50 Q99 185 101 315 Q520 312 899 315" progress={grow(progress, 0, .18)} color={chalk} width={2.6}/>
    {[106, 172, 238].map((y) => <path key={y} d={`M103 ${y} H892`} stroke="#f7f4dc1c" strokeDasharray="4 9" opacity={grow(progress, .08, .23)}/>)}
    {growthSamples.map(({label, path, y, color}, index) => <g key={label}>
      <Stroke d={path} color={color} progress={grow(progress, .07 + index * .14, .28 + index * .14)}/>
      <text x="738" y={y} fill={color} opacity={grow(progress, .20 + index * .14, .37 + index * .14)}>{label}</text>
      <Stroke d={`M736 ${y + 8} q48 5 126 -2`} color={color} width={2} progress={grow(progress, .23 + index * .14, .43 + index * .14)}/>
    </g>)}
  </svg></div>;
}

function MergeBoard({progress}: {progress: number}) {
  const rows = [
    [["[73, 12, 90, 41]", 500]], [["[73, 12]", 265], ["[90, 41]", 739]],
    [["73", 156], ["12", 368], ["90", 631], ["41", 842]],
    [["[12, 41, 73, 90]", 500]],
  ] as const;
  return <div className="chalkboard binary-board"><svg viewBox="0 0 1000 360" aria-hidden="true">
    <text x="73" y="45" className="hand">divide em níveis</text>
    <text x="74" y="335" className="hand" opacity={grow(progress, .65, .74)}>junta em ordem</text>
    {["M499 68 L265 125 M499 68 L739 125", "M265 142 L156 198 M265 142 L368 198 M739 142 L631 198 M739 142 L842 198",
      "M156 220 Q330 310 500 293 M842 220 Q683 311 500 293"].map((d, index) =>
      <Stroke key={d} d={d} progress={grow(progress, .16 + index * .19, .32 + index * .19)} color={index === 2 ? mint : index === 1 ? "#90c5fc" : yellow} width={2.5}/>)}
    <Stroke d="M393 307 Q498 320 608 305 L620 271 Q512 258 386 271 Z" color={mint} progress={grow(progress, .68, .87)} width={3}/>
    {rows.map((row, level) => row.map(([label, pos]) => <text key={label} x={pos} y={61 + level * 78}
      textAnchor="middle" fill={level === 3 ? yellow : chalk} opacity={grow(progress, .04 + level * .2, .14 + level * .2)}>
      {label}
    </text>))}
  </svg></div>;
}

const exerciseExamples = [
  {name: "countHalvingSteps(n)", goal: "Quantas vezes dá para dividir por 2 até sobrar 1?", cases: ["1   →  0", "8   →  3", "16  →  4", "100 →  6"], unit: "JavaScript 27"},
  {name: "sumArray(arr)", goal: "Devolva a soma de todos os valores.", cases: ["[1, 2, 3, 4]  →  10", "[]           →   0"], unit: "DSA 01"},
  {name: "countAllPairsNested(arr)", goal: "Conte as duplas de posições i < j com dois laços.", cases: ["[1, 2, 3, 4]  →   6", "[1]           →   0", "[]            →   0", "8 itens        →  28"], unit: "JavaScript 27"},
];

function ExerciseBoard({number, progress}: {number: number; progress: number}) {
  const {name, goal, cases, unit} = exerciseExamples[number - 1];
  return <div className="exercise-layout binary-exercise">
    <Terminal lines={[name, "", ...cases]} path={`${unit} · saída esperada`} progress={progress}/>
    <div className="exercise-brief" style={{opacity: grow(progress, .06, .26)}}>
      <span>DESAFIO {number} · FORGE</span><strong>{goal}</strong>
      <p style={{opacity: grow(progress, .24, .45)}}>Pause e resolva em JavaScript ou Python.</p>
    </div>
    <div className="exercise-source">github.com/andredeomondes/backend-engineering-forge</div>
  </div>;
}

function Visual({kind, progress, elapsed}: {kind: Scene["visual"]; progress: number; elapsed: number}) {
  if (kind === "binary-hook" || kind === "binary-game") return <RangeBoard elapsed={elapsed} opening={kind === "binary-hook"}/>;
  if (kind === "binary-small" || kind === "binary-scale") return <Comparison progress={progress} big={kind === "binary-scale"}/>;
  if (kind === "binary-orders") return <Terminal path="~/pedidos-ordenados" progress={progress}
    lines={["IDs   [12, 27, 41, 73, 90]", "alvo   73", "meio   41", "41 < 73  →  procure à direita", "encontrado: índice 3"]}/>;
  if (kind === "binary-code") return <Terminal path="~/buscar-pedido.js" progress={progress}
    lines={["let inicio = 0, fim = ids.length - 1;", "while (inicio <= fim) {", "  const meio = Math.floor((inicio + fim) / 2);",
      "  if (ids[meio] === alvo) return meio;", "  if (ids[meio] < alvo) inicio = meio + 1;", "  else fim = meio - 1;", "}", "return -1;"]}/>;
  if (kind === "binary-choices") return <Notes progress={progress} notes={[
    ["Já ordenado", "Aproveite a ordem para buscar"],
    ["Uma busca pontual", "Considere percorrer a lista"],
    ["Dados no banco", "Consulte o ID no próprio banco"],
  ]}/>;
  if (kind === "binary-big-o" || kind === "binary-recap") return <GrowthBoard progress={progress}/>;
  if (kind === "binary-halving") return <Terminal path="~/placar" progress={progress} lines={[
    "n = 100        até 7 palpites", "n = 200        até 8 palpites", "", "Dobrou a entrada · +1 no pior caso", "O(log n)",
  ]}/>;
  if (kind === "binary-merge") return <MergeBoard progress={progress}/>;
  if (kind === "binary-quadratic") return <PairGrid progress={progress} elapsed={elapsed}/>;
  if (kind === "binary-space") return <Notes progress={progress} notes={[
    ["Tempo", "Quantas posições o código visita?"],
    ["Memória extra", "Quantos dados auxiliares o código guarda?"],
  ]}/>;
  if (kind.startsWith("binary-exercise-")) return <ExerciseBoard number={Number(kind.slice(-1))} progress={progress}/>;
  if (kind === "hook") return <OrderCounter progress={progress}/>;
  if (kind === "ident") return <SeriesIdent progress={progress}/>;
  if (kind === "definition" || kind === "growth") return <SeriesGraph progress={progress} annotate={kind === "growth"}/>;
  if (kind === "constant" || kind === "linear" || kind === "trace") return <Cells mode={kind} progress={progress}/>;
  if (kind === "grid") return <PairGrid progress={progress}/>;
  if (kind === "code") return <Terminal progress={progress} path="~/dsa/demo.mjs" lines={[
    "function somar(valores) {", "  let total = 0;", "  for (const valor of valores) {", "    total += valor;", "  }", "  return total;", "}",
  ]}/>;
  if (kind === "terminal") return <Terminal progress={progress} path="~/dsa" lines={[
    "$ node comparar.mjs", " n     acesso     visitas     duplas", " 4          1           4          6", " 8          1           8         28",
    "16          1          16        120",
  ]}/>;
  if (kind === "apply") return <Notes progress={progress} notes={[
    ["Somar pedidos", "Relatório de valores"],
    ["Comparar pares", "Auditoria de combinações"],
    ["Buscar repetidos", "Deduplicação de IDs"],
  ]}/>;
  if (kind === "memory") return <Notes progress={progress} notes={[
    ["Somar a lista", "Um acumulador · O(1) extra"],
    ["Copiar a lista", "Um novo array · O(n) extra"],
  ]}/>;
  if (kind === "limits") return <Notes progress={progress} notes={[
    ["Big O", "Como o trabalho cresce"],
    ["Benchmark", "Quanto demorou neste ambiente"],
    ["Método", "Mesma entrada, várias execuções"],
  ]}/>;
  if (kind === "challenge") return <div className="exercise-layout">
    <Terminal progress={progress} path="~/backend-engineering-forge" lines={[
      "$ cd /unidade/dsa/dsa-01/findMax", "$ ide", "", "function findMax(valores) {", "  // Sua tentativa", "}", "$ test",
    ]}/>
    <svg viewBox="0 0 350 320" className="exercise-notes" aria-hidden="true">
      {["1. Olhe um valor", "2. Guarde o maior", "3. Confira um limite"].map((line, index) =>
        <text key={line} x="11" y={70 + index * 68} className="hand"
          opacity={grow(progress, 0.14 + index * 0.17, 0.3 + index * 0.17)}>{line}</text>)}
      <Stroke d="M10 146 Q140 170 278 145" progress={grow(progress, 0.44, 0.64)} width={3}/>
      <Stroke d="M13 228 Q112 222 232 232" progress={grow(progress, 0.64, 0.82)} color={chalk} width={2}/>
      <text x="14" y="277" className="hand" opacity={grow(progress, 0.75, 0.9)} fill={yellow}>Pause e tente.</text>
    </svg>
    <div className="exercise-source" style={{opacity: grow(progress, 0.56, 0.76)}}>github.com/andredeomondes/backend-engineering-forge</div>
  </div>;
  if (kind === "tests") return <Notes progress={progress} notes={[
    ["[7]", "Um elemento"],
    ["[-8, -2, -5]", "Apenas negativos"],
    ["[]", "Leia o contrato para entrada vazia"],
  ]}/>;
  return <Notes progress={progress} notes={[
    ["01 / Entrada", "O que n representa?"],
    ["02 / Tempo", "Que trabalho cresce?"],
    ["03 / Memória", "O que fica guardado?"],
  ]}/>;
}

function Shot({scene, index, length, binary}: {scene: Scene; index: number; length: number; binary: boolean}) {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame() * sourceFps / fps;
  const cut = grow(frame, 0, binary ? 8 : transitionFrames);
  const settle = spring({frame, fps: sourceFps, config: {damping: 21, mass: 0.75}, durationInFrames: 22});
  const progress = Math.min(1, frame / Math.max(length - 10, 1));
  const exit = grow(frame, length - 12, length + transitionFrames);
  const isOpening = index === 0;
  const chapterNumber = scene.visual.startsWith("chapter-") ? Number(scene.visual.slice(-1)) : 0;
  const rangeShot = scene.visual === "binary-hook" || scene.visual === "binary-game";
  const accent = binaryMotion.accents[scene.visual as keyof typeof binaryMotion.accents];
  const sinceAccent = accent === undefined ? -1 : frame / sourceFps - accent;
  const punch = grow(sinceAccent, 0, .74) * (1 - grow(sinceAccent, 1.28, 3.3));
  const direction = index % 2 === 0 ? 1 : -1;
  const drift = binary && !rangeShot ? grow(progress, .05, .95) : 0;
  const zoom = rangeShot ? 1 : 1.075 - 0.075 * settle + exit * (scene.section === "VINHETA" ? 0.19 : 0.07) + .068 * punch + .025 * drift;
  const theme = chapterNumber ? "chapter" : scene.section === "TEORIA" ? "theory" : scene.visual;
  return <AbsoluteFill className={`shot theme-${theme}${binary ? " board-film-shot" : ""}${rangeShot ? " range-shot" : ""}`} style={{opacity: isOpening ? 1 : cut}}>
    <div className="scene-main" style={{transform: `translate(${direction * (12 * punch + 7 * drift)}px, ${11 * (1 - settle) - 6 * punch}px) scale(${zoom})`, transformOrigin: scene.visual === "definition" ? "22% 70%" : "50% 51%"}}>
      {isOpening && <h1>{scene.title}</h1>}
      {chapterNumber > 0 ? <ChapterIdent number={chapterNumber} title={scene.title} progress={progress}/>
        : <Visual kind={scene.visual} progress={progress} elapsed={frame / sourceFps}/>}
    </div>
  </AbsoluteFill>;
}

function BigO({previewFrom, binary = false, orchestral = false}: {previewFrom?: string; binary?: boolean; orchestral?: boolean}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scenes = binary ? binaryScenes : roteiro;
  const marks = binary ? binaryTiming : timing;
  const previewIndex = scenes.findIndex(({visual}) => visual === previewFrom);
  const offset = previewIndex >= 0 ? marks.scenes[previewIndex].start / sourceFps : 0;
  const time = frame / fps + offset;
  const caption = marks.captions.find((item) => item.start <= time && time < item.end);
  const activeWord = caption?.words.findLastIndex((word) => word.start <= time);
  return <AbsoluteFill className="forge-film">
    <Audio src={staticFile(orchestral ? "mix-busca-binaria-orquestral.mp3" : binary ? "mix-busca-binaria.mp3" : "mix.mp3")} trimBefore={Math.round(offset * fps)}/>
    {marks.scenes.map(({start, frames}, index) => {
      const from = Math.round((start / sourceFps - offset) * fps);
      const until = Math.round(((start + frames + (index < marks.scenes.length - 1 ? transitionFrames : 0)) / sourceFps - offset) * fps);
      if (previewFrom && (until <= 0 || from >= 5 * fps)) return null;
      return <Sequence key={scenes[index].visual} from={from}
        durationInFrames={until - from} name={scenes[index].title}>
        <Shot scene={scenes[index]} index={index} length={frames} binary={binary}/>
      </Sequence>;
    })}
    {caption && <div className="caption">
      <span className="caption-chip">{caption.words.map((word, index) =>
        <span key={word.start} className={index === activeWord ? "spoken-word" : undefined}>{word.text}</span>)}</span>
    </div>}
    <div className={binary ? "watermark watermark-ad" : "watermark"}>
      {binary && <Img src={staticFile("ad-mark.webp")} alt="" />}
      andredeomondes.dev
    </div>
  </AbsoluteFill>;
}

registerRoot(() => <>
  <Composition id="BigOAula" component={BigOAula} width={1280} height={720} fps={sourceFps} durationInFrames={Math.round(aula.duration * sourceFps)}/>
  <Composition id="BigOBoard" component={BigOBoard} width={1280} height={720} fps={sourceFps} durationInFrames={timing.frames}/>
  <Composition id="BigOPro" component={BigOPro} width={1280} height={720} fps={sourceFps} durationInFrames={timing.frames}/>
  <Composition id="BigO" component={BigO} width={1280} height={720}
    fps={editFps} durationInFrames={Math.round(timing.frames * editFps / sourceFps)}/>
  <Composition id="BuscaBinaria" component={BigO} defaultProps={{binary: true}} width={1280} height={720}
    fps={sourceFps} durationInFrames={binaryTiming.frames}/>
  <Composition id="BuscaBinariaOrquestral" component={BigO} defaultProps={{binary: true, orchestral: true}} width={1280} height={720}
    fps={sourceFps} durationInFrames={binaryTiming.frames}/>
  <Composition id="AberturaDSA" component={BigO} defaultProps={{previewFrom: "ident"}} width={1280} height={720}
    fps={24} durationInFrames={120}/>
  <Composition id="CapituloDSA" component={BigO} defaultProps={{previewFrom: "chapter-1"}} width={1280} height={720}
    fps={24} durationInFrames={120}/>
</>);
