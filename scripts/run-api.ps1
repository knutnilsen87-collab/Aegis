$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$env:AEGIS_REPO_ROOT = (Get-Location).Path
$env:AEGIS_API_PORT = '4010'
Write-Host 'Starting platform-api on http://localhost:4010'
pnpm --filter @aegis/platform-api build
node .\apps\platform-api\dist\server.js