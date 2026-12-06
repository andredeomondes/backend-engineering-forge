# Auditoria do ForgeOS desktop (Tauri + Rust)

Data: 2026-12-06 · Branch: `codex/forgeos-tauri` · Escopo: `src-tauri/`,
modo `--desktop` de `tools/forge-web/server.js`, `tools/forge-web/src/api.ts`,
`tools/forge-web/prepare-desktop.js`.

Estado: **auditado, nada implementado**. Planejar antes de executar.

## O que está bom

- Rust como casca fina; Node (Express) como sidecar; API só em `127.0.0.1`.
- Token por abertura, removido de `process.env`, comparado com `timingSafeEqual`.
- Capabilities mínimas (só controles da janela) e CSP restrita.
- `desktop_api` valida método, prefixo `/api/`, origem e fragmento; `/api/../x`
  é normalizado e barrado.

## P1 — Robustez

| # | Problema | Onde | Correção proposta |
|---|---|---|---|
| 1 | Node fica órfão se o app travar/for morto; próxima abertura acusa porta em uso | `src/main.rs:17` | Node sai quando o stdin fecha (`process.stdin.on("end", …)`); alternativa: Job Object `KILL_ON_JOB_CLOSE` |
| 2 | Porta fixa 4320 + checagem TOCTOU via `TcpStream` | `src/sidecar.rs:61` | Node escuta na porta `0` e imprime `FORGE_DESKTOP_READY <porta>`; Rust lê a porta |
| 3 | Node cai após iniciar e `started` segue `true` | `src/sidecar.rs:115` | Em `Terminated`: zerar `started`, emitir `forge://sidecar-exited`, oferecer reinício |
| 4 | stdout/stderr descartados após o boot; app instalado sem console | `src/sidecar.rs:115` | `tauri-plugin-log` em `app_log_dir()` |
| 5 | Segunda instância só falha por porta | `src/main.rs` | `tauri-plugin-single-instance` focando a janela existente |

## P2 — Qualidade do Rust

| # | Problema | Correção proposta |
|---|---|---|
| 6 | `blocking_pick_folder()` em comando async segurando `started.lock()` | `pick_folder` + `oneshot`; pegar o lock depois |
| 7 | `TcpStream` síncrono em fn async | Some com o item 2 |
| 8 | `expect("sidecar mutex")` em `stop()` pode dar pânico ao fechar | `lock().unwrap_or_else(\|e\| e.into_inner())` |
| 9 | Body serializado duas vezes; resposta não-JSON (204/502) vira erro genérico | `body: Option<Value>` + `.json(&body)`; 204 → `Value::Null` |
| 10 | Erros só como `String` | Enum `DesktopError` (`thiserror` + `Serialize`) com código |
| 11 | Sem testes nem lint Rust | Funções puras + `#[cfg(test)]`; `cargo fmt --check` e `cargo clippy -D warnings` no lint/CI |

Nota: `cargo clippy` no Git Bash falha com `LNK1104: msvcrt.lib` (ambiente
MSVC não carregado). Rodar no "Developer PowerShell for VS".

## P3 — Empacotamento e distribuição

| # | Item | Correção proposta |
|---|---|---|
| 12 | Sem `[profile.release]` | `lto = true`, `codegen-units = 1`, `opt-level = "s"`, `strip = true`, `panic = "abort"` |
| 13 | Sidecar = `process.execPath` da máquina (~100 MB, v26.3.1); versão não fixada | `.nvmrc` + `engines`; `prepare-desktop.js` recusa versão diferente (mínimo Node 24 por `node:sqlite`) |
| 14 | Sem updater nem assinatura | `tauri-plugin-updater` com chave do Tauri; assinatura de código no Windows (SmartScreen) |
| 15 | Tamanho/posição da janela não persistem; `decorations: false` | `tauri-plugin-window-state`; revisar borda de resize e Snap Layouts |

## Decisão pendente: "Fase 2"

O `src-tauri/README.md` prevê migrar endpoints para comandos Rust.
Recomendação: **não migrar**. O ADR 0007 fixa TS no produto e Rust não está na
trilha. Rust fica com o que é do sistema operacional: ciclo de vida do processo,
logs, instância única, updater e escolha de pasta.

## Ordem sugerida

1. PR pequeno com itens 1–5 (`sidecar.rs`, `main.rs`, `Cargo.toml`, ~3 linhas em `server.js`).
2. Itens 6–11.
3. Itens 12–15 quando houver distribuição para outras máquinas.
