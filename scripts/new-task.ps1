param(
  [Parameter(Mandatory=$true)][string]$Goal,
  [string]$TaskType = 'bugfix',
  [string]$RepoId = 'local-repo'
)

$taskId = 'TASK-' + (Get-Date -Format 'yyyyMMdd-HHmmss')
$task = @{
  task_id = $taskId
  domain = 'aegiscode'
  task_type = $TaskType
  repo_id = $RepoId
  goal = $Goal
  constraints = @('minimal patch')
} | ConvertTo-Json -Depth 10

$outPath = Join-Path $PSScriptRoot "..\data\tasks\$taskId.json"
[System.IO.File]::WriteAllText((Resolve-Path (Split-Path $outPath -Parent)).Path + '\' + (Split-Path $outPath -Leaf), $task, [System.Text.UTF8Encoding]::new($false))
Write-Host "Created task: $taskId"