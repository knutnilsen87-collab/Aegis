import path from 'node:path';
import { runValidation } from '@aegis/tools/src/validation';

const repoRoot = process.env.AEGIS_REPO_ROOT ?? process.cwd();

export function runValidatedFlow() {
  const validation = runValidation(repoRoot);

  return validation;
}