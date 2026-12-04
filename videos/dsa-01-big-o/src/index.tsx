import React from "react";
import {AbsoluteFill, Composition, Easing, Sequence, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Audio} from "@remotion/media";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/geist";
import "@fontsource-variable/caveat";
import roteiro from "./roteiro.json";
import timing from "./timing.json";
import "./video.css";

const yellow = "#ffd43b";
const chalk = "#eeeae1";
const amber = "#ff9f1c";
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

function PairGrid({progress}: {progress: number}) {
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

function Visual({kind, progress}: {kind: Scene["visual"]; progress: number}) {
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

function Shot({scene, index, length}: {scene: Scene; index: number; length: number}) {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame() * sourceFps / fps;
  const cut = grow(frame, 0, transitionFrames);
  const settle = spring({frame, fps: sourceFps, config: {damping: 21, mass: 0.75}, durationInFrames: 22});
  const progress = Math.min(1, frame / Math.max(length - 10, 1));
  const exit = grow(frame, length - 12, length + transitionFrames);
  const isOpening = index === 0;
  const chapterNumber = scene.visual.startsWith("chapter-") ? Number(scene.visual.slice(-1)) : 0;
  const zoom = 1.075 - 0.075 * settle + exit * (scene.section === "VINHETA" ? 0.19 : 0.07);
  const theme = chapterNumber ? "chapter" : scene.section === "TEORIA" ? "theory" : scene.visual;
  return <AbsoluteFill className={`shot theme-${theme}`} style={{opacity: isOpening ? 1 : cut}}>
    <div className="scene-main" style={{transform: `translateY(${11 * (1 - settle)}px) scale(${zoom})`, transformOrigin: scene.visual === "definition" ? "22% 70%" : "50% 51%"}}>
      {isOpening && <h1>{scene.title}</h1>}
      {chapterNumber > 0 ? <ChapterIdent number={chapterNumber} title={scene.title} progress={progress}/>
        : <Visual kind={scene.visual} progress={progress}/>}
    </div>
  </AbsoluteFill>;
}

function BigO({previewFrom}: {previewFrom?: string}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const previewIndex = roteiro.findIndex(({visual}) => visual === previewFrom);
  const offset = previewIndex >= 0 ? timing.scenes[previewIndex].start / sourceFps : 0;
  const time = frame / fps + offset;
  const caption = timing.captions.find((item) => item.start <= time && time < item.end);
  const activeWord = caption?.words.findLastIndex((word) => word.start <= time);
  return <AbsoluteFill className="forge-film">
    <Audio src={staticFile("mix.mp3")} trimBefore={Math.round(offset * fps)}/>
    {timing.scenes.map(({start, frames}, index) => {
      const from = Math.round((start / sourceFps - offset) * fps);
      const until = Math.round(((start + frames + (index < timing.scenes.length - 1 ? transitionFrames : 0)) / sourceFps - offset) * fps);
      if (previewFrom && (until <= 0 || from >= 5 * fps)) return null;
      return <Sequence key={roteiro[index].visual} from={from}
        durationInFrames={until - from} name={roteiro[index].title}>
        <Shot scene={roteiro[index]} index={index} length={frames}/>
      </Sequence>;
    })}
    {caption && <div className="caption">
      <span className="caption-chip">{caption.words.map((word, index) =>
        <span key={word.start} className={index === activeWord ? "spoken-word" : undefined}>{word.text}</span>)}</span>
    </div>}
    <div className="watermark">andredeomondes.dev</div>
  </AbsoluteFill>;
}

registerRoot(() => <>
  <Composition id="BigO" component={BigO} width={1280} height={720}
    fps={editFps} durationInFrames={Math.round(timing.frames * editFps / sourceFps)}/>
  <Composition id="AberturaDSA" component={BigO} defaultProps={{previewFrom: "ident"}} width={1280} height={720}
    fps={24} durationInFrames={120}/>
  <Composition id="CapituloDSA" component={BigO} defaultProps={{previewFrom: "chapter-1"}} width={1280} height={720}
    fps={24} durationInFrames={120}/>
</>);
