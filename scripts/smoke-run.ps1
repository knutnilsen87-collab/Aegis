$ErrorActionPreference = 'Stop'

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
$outPath = Join-Path $repoRoot 'data\artifacts\SMOKE_RUN_NOTE.txt'

[System.IO.File]::WriteAllText(
  $outPath,
  'PS-2 smoke note: orchestrator planning flow code is present. Compile/run wiring still needs PS-3 validation path.' + [Environment]::NewLine,
  [System.Text.UTF8Encoding]::new($false)
)

Write-Host 'Smoke note written to data\artifacts\SMOKE_RUN_NOTE.txt'