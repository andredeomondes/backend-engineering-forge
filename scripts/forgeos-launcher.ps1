# Abre o ForgeOS sempre atualizado: derruba instâncias antigas (evita "porta em uso"),
# sobe o app em modo dev (o front vem direto do código da pasta, então qualquer
# alteração já aparece) e deixa o log em %LOCALAPPDATA%\ForgeOS\launcher.log.
$ErrorActionPreference = "Continue"
$repo = Split-Path -Parent $PSScriptRoot
$logDir = Join-Path $env:LOCALAPPDATA "ForgeOS"
New-Item -ItemType Directory -Force $logDir | Out-Null
$log = Join-Path $logDir "launcher.log"
"[$(Get-Date -Format s)] iniciando" | Set-Content $log -Encoding utf8

# 1. Encerra o que sobrou de execuções anteriores.
Get-Process -Name "forgeos", "forge-node" -ErrorAction SilentlyContinue | Stop-Process -Force
Get-CimInstance Win32_Process -Filter "Name = 'node.exe'" |
  Where-Object { $_.CommandLine -match [regex]::Escape($repo) -and $_.CommandLine -match "vite|tauri|forge-web" } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
foreach ($port in 1420) {
  Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue |
    ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
}
Start-Sleep -Seconds 2

# 2. Dependências: instala só se faltar (ou se o lockfile mudou depois da última instalação).
Set-Location $repo
$modules = Join-Path $repo "node_modules\.package-lock.json"
if (-not (Test-Path $modules) -or (Get-Item "package-lock.json").LastWriteTime -gt (Get-Item $modules).LastWriteTime) {
  "[$(Get-Date -Format s)] npm install" | Add-Content $log -Encoding utf8
  & npm install --no-audit --no-fund *>> $log
}

# 3. Sobe o app. O Cargo só recompila o Rust se ele mudou.
"[$(Get-Date -Format s)] tauri dev" | Add-Content $log -Encoding utf8
& npx tauri dev *>> $log
