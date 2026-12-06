import { isTauri } from "@tauri-apps/api/core";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "@fontsource-variable/inter/wght.css";

import { App } from "./App";
import { DesktopRoot } from "./components/ide/DesktopShell";
import "./styles/terminal-shell.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isTauri()
      ? <DesktopRoot>{(data) => <App desktopDashboard={data} />}</DesktopRoot>
      : <App />}
  </StrictMode>,
);
