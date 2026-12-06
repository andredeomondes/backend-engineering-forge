# ForgeOS desktop

O app Tauri carrega a interface Vite de `tools/forge-web`. O Rust inicia o Node.js incluído no instalador e encerra o processo junto com a janela. A API Express escuta em `127.0.0.1:4320` por padrão. O WebView faz as chamadas locais via Tauri e o processo Node valida um token criado a cada abertura.

## Desenvolver e empacotar

Use Node.js 24 ou superior e Rust estável da mesma arquitetura. No Windows, o build requer as ferramentas C++ do Visual Studio, o Windows SDK e o WebView2.

```powershell
npm ci
npm run forge:desktop
npm run build:desktop
```

No Windows, o instalador NSIS é gerado em `src-tauri/target/release/bundle/nsis/`. Para testar em paralelo com um Forge Web que já usa a porta 4320, configure `FORGE_DESKTOP_PORT` no ambiente de execução do ForgeOS.

## Abrir seus estudos

Na primeira abertura do app instalado, selecione a raiz do checkout com as dependências instaladas por `npm ci`. As aulas, os arquivos de exercício e o SQLite em `.forge/forge.db` pertencem a esse checkout. Os dados guardados pelo frontend no armazenamento local do navegador ficam no perfil do navegador. O app desktop tem seu próprio perfil para esses dados.

O runner Python usa o Python disponível na máquina. Os exercícios que usam Java ou SQL continuam usando suas ferramentas locais.

A migração de endpoints para comandos Rust fica para a Fase 2. A API Express continua responsável por testes, runners e progresso nesta fase.
