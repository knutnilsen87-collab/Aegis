$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
Write-Host 'Starting mission-interface UI'
pnpm --filter @aegis/mission-interface dev