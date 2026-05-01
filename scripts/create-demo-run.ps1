$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$env:AEGIS_REPO_ROOT = (Get-Location).Path

Write-Host 'Creating demo run via platform-api logic'
node -e "import('./apps/orchestrator/dist/index.js').then(m => console.log('orchestrator build required before live demo'))"