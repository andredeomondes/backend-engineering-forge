import { spawn } from "node:child_process";
import { styleText, stripVTControlCharacters } from "node:util";

import { Box, Text, render, useApp, useInput } from "ink";
import { createElement as h, useState } from "react";

import { listUnits } from "../forge-core/curriculum.js";
import { getSetting } from "../forge-core/database.js";
import { getUnitDetail, testUnit } from "../forge-core/services.js";

const help = "npm run forge:terminal -- [unidade]\n↑/↓ unidades, ←/→ missões, E editar, R testar, Q sair.";

const heroes = {
  coder: [".cccc...", "cccccc..", "cssbsc..", "cssssc..", ".cggc...", "cggggcyy", "cggggcyy", ".bb.bb.."],
  knight: ["...aa...", "..ayaaa.", "..aaaaa.", "..abbaa.", "...aa...", ".aayyaa.", "aaaayya.", ".bb.bb.."],
  scout: ["...gg...", "..gggg..", ".gggggg.", "..sbsb..", "..ssss.y", ".yggg.yy", "..gggy..", "..b..b.."],
};
const palette = { c: "cyan", g: "green", y: "yellow", s: "white", b: "blue", a: "white" };
const pixelGlyph = { ".": "  ", b: "░░", s: "▒▒" };

function PixelHero({ sprite }) {
  return h(Box, { flexDirection: "column", width: 16, flexShrink: 0 }, sprite.map((line, row) =>
    h(Text, { key: row }, [...line].map((pixel, column) =>
      h(Text, { key: column, color: palette[pixel] }, pixelGlyph[pixel] ?? "██"),
    )),
  ));
}

function Terminal({ units, initialUnit, initialMission, initialNotice, onEdit }) {
  const { exit } = useApp();
  const [index, setIndex] = useState(initialUnit);
  const [missionIndex, setMissionIndex] = useState(initialMission);
  const [runState, setRunState] = useState(null);
  const [running, setRunning] = useState(false);
  const [notice, setNotice] = useState(initialNotice);
  const unit = units[index];
  const exercise = unit.exercises[missionIndex];

  async function run() {
    setRunning(true);
    setNotice("");
    setRunState(null);
    try {
      setRunState(await testUnit(unit.id, exercise.id));
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "O teste não concluiu.");
    } finally {
      setRunning(false);
    }
  }

  useInput((input, key) => {
    if (input === "q" || key.escape) return exit();
    if (running) return;
    if (key.upArrow || key.downArrow) {
      const next = (index + units.length + (key.upArrow ? -1 : 1)) % units.length;
      setIndex(next);
      setMissionIndex(0);
    } else if (key.leftArrow || key.rightArrow) {
      setMissionIndex((value) => (value + unit.exercises.length + (key.leftArrow ? -1 : 1)) % unit.exercises.length);
    } else if (input === "e") {
      onEdit({ index, missionIndex });
      return exit();
    } else if (input === "r") {
      void run();
      return;
    } else {
      return;
    }
    setRunState(null);
    setNotice("");
  });

  const hero = unit.track === "java" ? heroes.knight : unit.track === "dsa" ? heroes.scout : heroes.coder;
  const from = Math.min(Math.max(index - 2, 0), Math.max(0, units.length - 5));
  const result = runState?.result;
  const output = result ? stripVTControlCharacters(result.output).trim().split(/\r?\n/).slice(-8).join("\n") : "";

  return h(Box, { flexDirection: "column", borderStyle: "single", borderColor: "cyan", paddingX: 1 }, [
    h(Box, { key: "hero", columnGap: 2, marginBottom: 1 }, [
      h(PixelHero, { key: "sprite", sprite: hero }),
      h(Box, { key: "title", flexDirection: "column", justifyContent: "center" }, [
        h(Text, { key: "brand", color: "cyan", bold: true }, "BACKEND ENGINEERING FORGE"),
        h(Text, { key: "lab" }, "Laboratório de código"),
        h(Text, { key: "phase", dimColor: true }, `Fase ${unit.phase} · ${unit.id.toUpperCase()}`),
      ]),
    ]),
    h(Text, { key: "units-label", bold: true }, "Unidades"),
    ...units.slice(from, from + 5).map((item) => h(Text, {
      key: item.id, color: item.id === unit.id ? "cyan" : undefined, bold: item.id === unit.id,
    }, `${item.id === unit.id ? "›" : " "} ${item.id.toUpperCase()} ${item.title}`)),
    h(Box, { key: "mission", flexDirection: "column", marginTop: 1 }, [
      h(Text, { key: "name", color: "yellow", bold: true }, `Missão ${missionIndex + 1}/${unit.exercises.length} · ${exercise.name}`),
      h(Text, { key: "goal" }, exercise.detail?.objective ?? exercise.summary),
    ]),
    running ? h(Text, { key: "running", color: "yellow" }, "Executando testes…") : null,
    notice ? h(Text, { key: "notice", color: "yellow" }, notice) : null,
    result ? h(Box, { key: "result", flexDirection: "column", marginTop: 1 }, [
      h(Text, { key: "status", color: result.success ? "green" : "yellow", bold: true },
        runState.noTests ? "Sem teste próprio para esta missão." : `${result.passed}/${result.total} testes passaram`),
      output ? h(Text, { key: "output", dimColor: true }, output) : null,
    ]) : null,
    h(Box, { key: "keys", marginTop: 1 }, h(Text, { dimColor: true }, "↑/↓ Unidades   ←/→ Missões   E Editar   R Testar   Q Sair")),
  ]);
}

async function runTerminal(requested) {
  const units = listUnits().filter((unit) => unit.missionTestable && unit.exercises.length);
  const focus = requested || getSetting("current_unit", "js-01");
  let index = units.findIndex((unit) => unit.id === focus);
  if (requested && index < 0) {
    console.error(styleText("yellow", `Unidade de código desconhecida: ${requested}`));
    process.exitCode = 1;
    return;
  }
  index = Math.max(0, index);
  let initialMission = Math.max(0, getUnitDetail(units[index].id).missions.findIndex(
    (mission) => mission.status !== "passed" && mission.status !== "manual",
  ));
  let notice = "";
  while (true) {
    let edit;
    const app = render(h(Terminal, {
      units, initialUnit: index, initialMission, initialNotice: notice, onEdit: (value) => { edit = value; },
    }));
    await app.waitUntilExit();
    if (!edit) return;
    ({ index, missionIndex: initialMission } = edit);
    const command = process.env.VISUAL || process.env.EDITOR || (process.platform === "win32" ? "notepad.exe" : "vi");
    notice = await new Promise((resolve) => {
      const child = spawn(command, [units[index].exercisePath], { stdio: "inherit", shell: false });
      child.on("error", () => resolve("Não foi possível abrir o editor. Defina EDITOR com o caminho do executável."));
      child.on("exit", (code) => resolve(code === 0 ? "Arquivo reaberto. Use R para testar sua tentativa." : "O editor terminou com erro."));
    });
  }
}

if (process.argv.includes("--help")) {
  console.log(help);
} else if (!process.stdin.isTTY || !process.stdout.isTTY) {
  console.error(`Abra um terminal interativo para usar o Forge.\n${help}`);
  process.exitCode = 1;
} else {
  await runTerminal(process.argv[2]);
}
