# Cria os atalhos do ForgeOS no Menu Iniciar e na Área de Trabalho.
# Para fixar na barra de tarefas: botão direito no atalho do Menu Iniciar > Fixar na barra de tarefas.
$repo = Split-Path -Parent $PSScriptRoot
$launcher = Join-Path $repo "scripts\forgeos-launcher.ps1"
$icon = Join-Path $repo "src-tauri\icons\icon.ico"
$shell = New-Object -ComObject WScript.Shell
$targets = @(
  (Join-Path ([Environment]::GetFolderPath("Programs")) "ForgeOS.lnk"),
  (Join-Path ([Environment]::GetFolderPath("Desktop")) "ForgeOS.lnk")
)
foreach ($path in $targets) {
  $link = $shell.CreateShortcut($path)
  $link.TargetPath = (Get-Command powershell.exe).Source
  $link.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$launcher`""
  $link.WorkingDirectory = $repo
  $link.IconLocation = $icon
  $link.Description = "ForgeOS (sempre atualizado)"
  $link.WindowStyle = 7
  $link.Save()
  "criado: $path"
}
