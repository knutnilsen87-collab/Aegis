import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

function loadRepoConfig(repoRoot: string) {
  const configPath = path.join(repoRoot, 'configs', 'repos', 'local.json');
  return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

export interface ValidationResult {
  status: 'pass' | 'fail';
  checks: string[];
  failures: string[];
}

export function runValidation(repoRoot: string): ValidationResult {
  const config = loadRepoConfig(repoRoot);

  const checks: string[] = [];
  const failures: string[] = [];

  for (const [name, cmd] of Object.entries(config.commands)) {
    try {
      execSync(cmd as string, {
        cwd: repoRoot,
        stdio: 'pipe'
      });
      checks.push(${name}: ok);
    } catch {
      failures.push(${name}: failed);
      return {
        status: 'fail',
        checks,
        failures
      };
    }
  }

  return {
    status: 'pass',
    checks,
    failures: []
  };
}