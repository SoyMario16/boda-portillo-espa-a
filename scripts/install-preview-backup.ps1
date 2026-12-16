# Ejecutar desde Windows con el perfil que preparó la custodia DPAPI.
param([switch]$Production)
$ErrorActionPreference = 'Stop'
$folder = if ($Production) { 'Boda82-Produccion' } else { 'Boda81-Pruebas' }
$directory = Join-Path $env:LOCALAPPDATA $folder
$name = if ($Production) { 'Boda-Produccion-Backup82' } else { 'Boda-Pruebas-Backup81' }
$runner = Join-Path $directory 'backup-preview.mjs'
$node = (Get-Command node.exe -CommandType Application | Select-Object -First 1).Source
if ((Get-TimeZone).Id -ne 'Central America Standard Time') { throw 'Revisar zona horaria de Guatemala.' }
foreach ($item in 'custodia.dpapi','estructura.json','root.crt') {
  if (-not (Test-Path -LiteralPath (Join-Path $directory $item))) { throw "Falta $item" }
}
if (Get-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue) { throw 'La tarea ya existe.' }
$source = Join-Path $PSScriptRoot 'backup-preview.mjs'
if (Test-Path -LiteralPath $runner) {
  if ((Get-FileHash $source).Hash -ne (Get-FileHash $runner).Hash) { throw 'Revisar versión del ejecutor instalado.' }
} else {
  [IO.File]::Copy($source, $runner, $false)
}
$arguments = '"{0}" backup' -f $runner
if ($Production) {
  if (-not (Test-Path -LiteralPath (Join-Path $directory 'evento.txt'))) { throw 'Falta el identificador del evento' }
  $arguments += ' --production'
}
$action = New-ScheduledTaskAction -Execute $node -Argument $arguments -WorkingDirectory $directory
$trigger = New-ScheduledTaskTrigger -Daily -At '19:00'
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 15) -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
$user = [Security.Principal.WindowsIdentity]::GetCurrent().Name
$principal = New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Principal $principal -Description "Copia cifrada y restauración aislada de $folder. Requiere Docker Desktop." | Select-Object TaskName,State
