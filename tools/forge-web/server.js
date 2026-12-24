import express from "express";
import { timingSafeEqual } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  addStudySession,
  exportData,
  exportSessionsCsv,
  finishReview,
  getDashboard,
  getAgentLevel,
  getReviews,
  setAgentLevel,
  getUnitDetail,
  markAllMissions,
  markMission,
  saveUnitReflection,
  removeStudySession,
  revealUnitHint,
  getTrail,
  markTrailNode,
  setCurrentUnit,
  setTrailItem,
  testUnit,
} from "../forge-core/services.js";
import { getDatabase, getSetting, listAllStudySessions, pauseStudyTimerOnStartup, readStudyTimer, setSetting, updateStudyTimer } from "../forge-core/database.js";
import { getUnit } from "../forge-core/curriculum.js";
import { getAlgorithms, markAlgorithmDay, recordAlgorithmAttempt } from "../forge-core/algorithms.js";
import { algorithmCases, runAlgorithmPractice, runCode } from "../forge-core/algorithm-runner.js";
import { getExerciseSource, saveExerciseSource } from "../forge-core/exercise-source.js";
import { getTheory, readItemPractice, saveItemPractice, saveTheoryNote, testItemPractice } from "../forge-core/theory.js";
import {
  addHighlight, deleteHighlight, getBook, getBookAsset, getChapter, listBooks, listHighlights,
  readingsFor, saveDrawing, setChapterStatus, updateHighlight,
} from "../forge-core/books.js";
import { getSyncStatus, requestSync, startSync, syncClientState, trackUserFile } from "../forge-core/sync.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.join(currentDirectory, "src");
const distRoot = path.join(currentDirectory, "dist");
const port = Number(process.env.FORGE_PORT || 4310);
const isProduction = process.argv.includes("--production");
const isDesktop = process.argv.includes("--desktop");
const desktopToken = Buffer.from(process.env.FORGE_DESKTOP_TOKEN || "");
if (isDesktop && desktopToken.length === 0) {
  throw new Error("Inicie o modo desktop pelo ForgeOS.");
}
if (isDesktop) delete process.env.FORGE_DESKTOP_TOKEN;
const app = express();

getDatabase();
app.disable("x-powered-by");
if (isDesktop) {
  app.use((request, response, next) => {
    const token = Buffer.from(request.get("x-forge-desktop-token") || "");
    if (token.length !== desktopToken.length || !timingSafeEqual(token, desktopToken)) {
      return response.status(403).json({ error: "Abra a API pelo aplicativo ForgeOS." });
    }
    next();
  });
}
app.use(express.json({ limit: "3mb" }));

// Toda gravação bem-sucedida agenda uma sincronização com o GitHub (agrupada em poucos segundos).
app.use("/api", (request, response, next) => {
  if (request.method !== "GET" && !request.path.startsWith("/sync")) {
    response.on("finish", () => {
      if (response.statusCode < 400) requestSync();
    });
  }
  next();
});

function api(handler) {
  return async (request, response, next) => {
    try {
      const result = await handler(request, response);
      if (!response.headersSent) response.json(result);
    } catch (error) {
      next(error);
    }
  };
}

const localHosts = new Set([`127.0.0.1:${port}`, `localhost:${port}`]);
let runningTests = false;

function requireLocalEditor(request, response, next) {
  const host = request.get("Host");
  const origin = request.get("Origin");
  if (!localHosts.has(host) || (origin && origin !== `http://${host}`) ||
      request.get("Sec-Fetch-Site") === "cross-site") {
    response.status(403).json({ error: "Abra o Forge pelo endereço local do painel." });
    return;
  }
  response.set("Cache-Control", "no-store");
  next();
}

async function withTestSlot(action) {
  if (runningTests) throw new Error("Há testes em execução. Aguarde e tente novamente.");
  runningTests = true;
  try {
    return await action();
  } finally {
    runningTests = false;
  }
}

app.get(
  "/api/dashboard",
  api(() => getDashboard()),
);
app.get("/api/theory/:itemId", api((request) => getTheory(request.params.itemId)));
app.get("/api/theory/:itemId/practice", requireLocalEditor, api((request) => readItemPractice(request.params.itemId)));
app.put("/api/theory/:itemId/practice", requireLocalEditor, api((request) =>
  withTestSlot(() => saveItemPractice(request.params.itemId, request.body))));
app.post("/api/theory/:itemId/practice/tests", requireLocalEditor, api((request) =>
  withTestSlot(() => testItemPractice(request.params.itemId))));
app.put("/api/theory/:itemId/note", requireLocalEditor, api((request) => saveTheoryNote(request.params.itemId, request.body)));
app.get("/api/books", api(() => listBooks()));
app.get("/api/books/:slug", api((request) => getBook(request.params.slug)));
app.get("/api/books/:slug/highlights", api((request) => listHighlights(request.params.slug)));
app.get("/api/books/:slug/chapters/:number", api((request) => getChapter(request.params.slug, request.params.number, request.query.lang === "en" ? "en" : "pt")));
app.put("/api/books/:slug/chapters/:number/status", requireLocalEditor, api((request) =>
  setChapterStatus(request.params.slug, request.params.number, request.body?.status ?? null),
));
app.post("/api/books/:slug/chapters/:number/highlights", requireLocalEditor, api((request) =>
  addHighlight(request.params.slug, request.params.number, request.body),
));
app.put("/api/books/:slug/chapters/:number/drawing", requireLocalEditor, api((request) =>
  saveDrawing(request.params.slug, request.params.number, request.body),
));
app.put("/api/highlights/:id", requireLocalEditor, api((request) => updateHighlight(request.params.id, request.body)));
app.delete("/api/highlights/:id", requireLocalEditor, api((request) => deleteHighlight(request.params.id)));
app.get("/api/books/:slug/assets/:file", api((request) => {
  const file = getBookAsset(request.params.slug, request.params.file);
  const mime = /.png$/i.test(file) ? "image/png" : /.jpe?g$/i.test(file) ? "image/jpeg" : /.gif$/i.test(file) ? "image/gif" : "application/octet-stream";
  return { dataUrl: `data:${mime};base64,${readFileSync(file).toString("base64")}` };
}));
app.get("/api/readings/:id", api((request) => readingsFor(request.params.id, typeof request.query.track === "string" ? request.query.track : undefined)));
app.get("/api/algorithms", api(() => getAlgorithms()));
app.post("/api/algorithms/attempts", api((request) => recordAlgorithmAttempt(request.body)));
app.post("/api/algorithms/days", api((request) => markAlgorithmDay(request.body)));
app.post("/api/algorithms/:practiceId/run", requireLocalEditor, api((request) =>
  withTestSlot(() => runAlgorithmPractice(request.params.practiceId, request.body?.code, request.body?.language, request.body?.cases)),
));
app.get("/api/algorithms/:practiceId/cases", api((request) => algorithmCases(request.params.practiceId)));
app.post("/api/run", requireLocalEditor, api((request) =>
  withTestSlot(() => runCode(request.body?.code, request.body?.language, request.body?.stdin ?? "")),
));
app.get(
  "/api/units/:unitId",
  api((request) => getUnitDetail(request.params.unitId)),
);
app.post(
  "/api/focus",
  api((request) => setCurrentUnit(request.body.unitId)),
);
app.post(
  "/api/study-sessions",
  api((request) => addStudySession(request.body)),
);
const appearanceKey = "desktop_appearance";
app.get("/api/desktop-appearance", requireLocalEditor, api(() => JSON.parse(getSetting(appearanceKey, "null"))));
app.put("/api/desktop-appearance", requireLocalEditor, api((request) => {
  const { accent, light } = request.body ?? {};
  if (!["neutral", "emerald", "glacier", "amethyst", "amber"].includes(accent) || typeof light !== "boolean") {
    throw new Error("Aparência inválida.");
  }
  const appearance = { accent, light };
  setSetting(appearanceKey, JSON.stringify(appearance));
  return appearance;
}));
app.get("/api/study-sessions", api(() => listAllStudySessions().reverse()));
app.get("/api/study-timer", requireLocalEditor, api(() => readStudyTimer()));
app.post("/api/study-timer", requireLocalEditor, api((request) => {
  const { action, unitId, confirmed } = request.body ?? {};
  if (action === "start" && !getUnit(unitId)) throw new Error("Unidade inválida para esta sessão de estudo.");
  return updateStudyTimer(action, unitId, Date.now(), { confirmed: confirmed === true });
}));
app.get("/api/agent-level", api(() => getAgentLevel()));
app.put("/api/agent-level", requireLocalEditor, api((request) => setAgentLevel(request.body?.level)));
app.delete(
  "/api/study-sessions/:id",
  api((request) => removeStudySession(request.params.id)),
);
app.post(
  "/api/units/:unitId/hints/:level",
  api((request) => revealUnitHint(request.params.unitId, request.params.level)),
);
app.post(
  "/api/units/:unitId/tests",
  requireLocalEditor,
  api((request) => withTestSlot(() => testUnit(request.params.unitId, request.body?.exerciseId))),
);
app.get("/api/units/:unitId/missions/:exerciseId/code", requireLocalEditor, api((request) =>
  getExerciseSource(request.params.unitId, request.params.exerciseId),
));
function saveAndTrackExercise(unitId, exerciseId, body) {
  const source = saveExerciseSource(unitId, exerciseId, body);
  trackUserFile(getUnit(unitId).exercisePath);
  return source;
}
app.put("/api/units/:unitId/missions/:exerciseId/code", requireLocalEditor, api((request) =>
  withTestSlot(() => saveAndTrackExercise(request.params.unitId, request.params.exerciseId, request.body)),
));
app.post("/api/units/:unitId/missions/:exerciseId/code/tests", requireLocalEditor, api((request) =>
  withTestSlot(async () => {
    const { unitId, exerciseId } = request.params;
    const source = saveAndTrackExercise(unitId, exerciseId, request.body);
    return { ...await testUnit(unitId, exerciseId), source };
  }),
));
app.post(
  "/api/units/:unitId/missions/:exerciseId",
  api((request) => {
    const done = request.body?.done;
    if (typeof done !== "boolean") throw new Error("Valor 'done' deve ser booleano.");
    return markMission(request.params.unitId, request.params.exerciseId, done);
  }),
);
app.post(
  "/api/units/:unitId/missions",
  api((request) => markAllMissions(request.params.unitId)),
);
app.post(
  "/api/units/:unitId/reflection",
  api((request) =>
    saveUnitReflection(
      request.params.unitId,
      request.body?.reflection,
      request.body?.confidence,
    ),
  ),
);
app.get(
  "/api/trail",
  api(() => getTrail()),
);
app.post(
  "/api/trail/items/:itemId",
  api((request) => setTrailItem(request.params.itemId, request.body?.done)),
);
app.post(
  "/api/trail/nodes/:nodeId/complete",
  api((request) => markTrailNode(request.params.nodeId)),
);
app.get(
  "/api/reviews",
  api(() => getReviews()),
);
app.post(
  "/api/reviews/:reviewId/complete",
  api((request) => finishReview(request.params.reviewId, request.body.confidence)),
);
app.get("/api/sync/status", requireLocalEditor, api(() => getSyncStatus()));
app.post("/api/sync/now", requireLocalEditor, api(() => {
  requestSync(0);
  return getSyncStatus();
}));
app.post("/api/sync/client-state", requireLocalEditor, api((request) => syncClientState(request.body)));
app.get("/api/export/json", (_request, response) => {
  response.attachment(`forge-backup-${new Date().toISOString().slice(0, 10)}.json`);
  response.json(exportData());
});
app.get("/api/export/csv", (_request, response) => {
  response.attachment(`forge-sessoes-${new Date().toISOString().slice(0, 10)}.csv`);
  response.type("text/csv").send(exportSessionsCsv());
});

app.use("/api", (error, _request, response, _next) => {
  console.error(error);
  response
    .status(400)
    .json({ error: error.message || "Não foi possível concluir a operação." });
});

if (isDesktop) {
  app.use((_request, response) =>
    response.status(404).json({ error: "Rota da API local indisponível." }),
  );
} else if (isProduction) {
  if (!existsSync(distRoot))
    throw new Error("Execute npm run build:web antes do modo de produção.");
  app.use(express.static(distRoot));
  app.use((_request, response) => response.sendFile(path.join(distRoot, "index.html")));
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({
    configFile: path.join(currentDirectory, "vite.config.js"),
    root: clientRoot,
    appType: "spa",
    server: { middlewareMode: true },
  });
  app.use(vite.middlewares);
}

await startSync();
pauseStudyTimerOnStartup();
app.listen(port, "127.0.0.1", () => {
  if (isDesktop) console.log("FORGE_DESKTOP_READY");
  console.log(`Forge Web disponível em http://127.0.0.1:${port}`);
});
