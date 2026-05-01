$ErrorActionPreference = 'Stop'
Write-Host 'Bootstrapping AegisCode repo...'

if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
  Write-Warning 'pnpm not found. Install pnpm before running install/build steps.'
} else {
  Write-Host 'pnpm found.'
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Warning 'Node.js not found. Install Node.js before running build steps.'
} else {
  Write-Host 'Node.js found.'
}

Write-Host 'Repo structure ready.'