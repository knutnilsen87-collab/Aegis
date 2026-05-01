import fs from 'node:fs';
import path from 'node:path';
import {
  fileExists,
  listDirectories,
  readJsonFile,
  readJsonFileOrNull,
  writeJsonFile
} from '@aegis/file-store';
import { executePlanningFlow } from '@aegis/orchestrator';
import type { Task } from '@aegis/schemas';
import { runValidation } from '@aegis/tools/src/validation';

const repoRoot = process.env.AEGIS_REPO_ROOT ?? process.cwd();
const artifactsRoot = path.join(repoRoot, 'data', 'artifacts');

function loadRepoConfig() {
  const configPath = path.join(repoRoot, 'configs', 'repos', 'local.json');
  return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

function resolveReviewerRole(reviewerId?: string): string | null {
  const config = loadRepoConfig();
  if (!reviewerId) return null;
  return config.reviewers?.[reviewerId] ?? null;
}

export function startApi() {
  return {
    message: 'API ready',
    endpoints: [
      '/health',
      '/tasks',
      '/runs',
      '/runs/latest/mission-room',
      '/runs/:id/mission-room',
      '/runs/:id/actions/simulate',
      '/runs/:id/actions/verify',
      '/runs/:id/actions/approve',
      '/runs/:id/actions/commit'
    ]
  };
}

export function createTaskEndpoint(input: Omit<Task, 'task_id' | 'domain'>) {
  return executePlanningFlow(input);
}

export function getLatestRunId(): string | null {
  const dirs = listDirectories(artifactsRoot).sort();
  if (dirs.length === 0) return null;
  return dirs[dirs.length - 1] ?? null;
}

export function listRuns(): string[] {
  return listDirectories(artifactsRoot).sort().reverse();
}

function getRunRoot(runId: string): string {
  return path.join(artifactsRoot, runId);
}

function getBundlePath(runId: string): string {
  const runRoot = getRunRoot(runId);
  const finalPath = path.join(runRoot, 'status_bundle.final.json');
  const latestPath = path.join(runRoot, 'status_bundle.latest.json');
  return fileExists(finalPath) ? finalPath : latestPath;
}

function writeLatestBundle(runId: string, bundle: any): void {
  const runRoot = getRunRoot(runId);
  writeJsonFile(path.join(runRoot, 'status_bundle.latest.json'), bundle);
  writeJsonFile(path.join(runRoot, 'status_bundle.current.json'), bundle);
}

function readApprovalDecision(runId: string): any | null {
  const runRoot = getRunRoot(runId);
  return readJsonFileOrNull(path.join(runRoot, 'approval_decision.json'));
}

function readValidationResult(runId: string): any | null {
  const runRoot = getRunRoot(runId);
  return readJsonFileOrNull(path.join(runRoot, 'validation_result.json'));
}

function writeActionArtifacts(runId: string, action: 'simulate' | 'verify' | 'approve' | 'commit', bundle: any, extra?: any) {
  const runRoot = getRunRoot(runId);

  if (action === 'simulate') {
    writeJsonFile(path.join(runRoot, 'simulation_result.json'), {
      run_id: runId,
      simulated_at: new Date().toISOString(),
      expected_effect: 'bounded state progression without mutation side effects',
      assumptions: [
        'current plan is acceptable',
        'validation plan remains relevant'
      ],
      verified_vs_unverified: {
        verified: [],
        unverified: ['expected effect', 'runtime success']
      },
      bundle_version: bundle.bundle_version
    });
  }

  if (action === 'approve') {
    writeJsonFile(path.join(runRoot, 'approval_decision.json'), {
      run_id: runId,
      decision: 'approved',
      approved_at: new Date().toISOString(),
      bundle_version: bundle.bundle_version,
      reviewer_id: extra?.reviewer_id ?? 'unknown',
      reviewer_role: extra?.reviewer_role ?? 'unknown'
    });
  }

  if (action === 'verify' && extra?.validation_result) {
    writeJsonFile(path.join(runRoot, 'validation_result.json'), extra.validation_result);
    writeJsonFile(path.join(runRoot, 'verification_provenance.json'), {
      run_id: runId,
      provider: extra.validation_result?.provenance?.provider ?? 'unknown',
      pipeline_name: extra.validation_result?.provenance?.pipeline_name ?? 'unknown',
      executed_at: extra.validation_result?.provenance?.executed_at ?? new Date().toISOString(),
      required_checks: extra.validation_result?.provenance?.required_checks ?? [],
      bundle_version: bundle.bundle_version
    });
  }

  writeJsonFile(path.join(runRoot, 'last_action.json'), {
    run_id: runId,
    action,
    recorded_at: new Date().toISOString(),
    bundle_version: bundle.bundle_version,
    status: 'applied',
    reviewer_id: extra?.reviewer_id ?? null,
    reviewer_role: extra?.reviewer_role ?? null
  });
}

function mutateBundleForAction(bundle: any, action: 'simulate' | 'verify' | 'approve' | 'commit', extra?: any) {
  const next = structuredClone(bundle ?? {});
  next.bundle_version = (next.bundle_version ?? 0) + 1;

  next.current_state = next.current_state ?? {};
  next.verification_layer = next.verification_layer ?? {};
  next.trust_layer = next.trust_layer ?? {};
  next.action_layer = next.action_layer ?? {};
  next.policy_layer = next.policy_layer ?? {};

  if (action === 'simulate') {
    next.current_state.lifecycle_state = 'planned';
    next.action_layer.recommended_next_action = 'verify';
    next.action_layer.last_action = 'simulate';
    next.simulation_state = 'completed';
  }

  if (action === 'verify') {
    const validation = extra?.validation_result;

    next.current_state.lifecycle_state = validation?.status === 'pass' ? 'verifying' : 'failed';
    next.verification_layer.verification_status = validation?.status === 'pass' ? 'pass' : 'fail';
    next.verification_layer.coverage_status = validation?.coverage ?? 'unknown';
    next.verification_layer.provenance_provider = validation?.provenance?.provider ?? 'unknown';
    next.action_layer.recommended_next_action = validation?.status === 'pass' ? 'approve' : 'review';
    next.action_layer.last_action = 'verify';
  }

  if (action === 'approve') {
    next.current_state.lifecycle_state = 'reviewing';
    next.trust_layer.approval_recommendation = 'review_recommended';
    next.action_layer.recommended_next_action = 'commit';
    next.action_layer.last_action = 'approve';
    next.approval_state = 'approved';
    next.policy_layer.last_reviewer_id = extra?.reviewer_id ?? 'unknown';
    next.policy_layer.last_reviewer_role = extra?.reviewer_role ?? 'unknown';
  }

  if (action === 'commit') {
    next.current_state.lifecycle_state = 'succeeded';
    next.current_state.terminal_state = true;
    next.action_layer.recommended_next_action = 'review';
    next.action_layer.last_action = 'commit';
    next.commit_state = 'completed';
  }

  return next;
}

function enforceActionPolicy(runId: string, action: 'simulate' | 'verify' | 'approve' | 'commit', reviewerId?: string) {
  const config = loadRepoConfig();
  const runRoot = getRunRoot(runId);
  const reviewerRole = resolveReviewerRole(reviewerId);

  if (action === 'approve') {
    const allowedRoles = config.approval?.allowed_roles_for_approve ?? [];
    if (!reviewerId || !reviewerRole || !allowedRoles.includes(reviewerRole)) {
      return {
        allowed: false,
        error: {
          error_code: 'APPROVER_ROLE_REQUIRED',
          message: 'Approve requires an allowed reviewer role'
        }
      };
    }
  }

  if (action === 'commit') {
    const allowedRoles = config.approval?.allowed_roles_for_commit ?? [];
    if (!reviewerId || !reviewerRole || !allowedRoles.includes(reviewerRole)) {
      return {
        allowed: false,
        error: {
          error_code: 'COMMITTER_ROLE_REQUIRED',
          message: 'Commit requires an allowed reviewer role'
        }
      };
    }
  }

  if (action === 'commit') {
    const approval = readApprovalDecision(runId);
    if (config.policy?.commit_requires_approval && !approval) {
      return {
        allowed: false,
        error: {
          error_code: 'APPROVAL_REQUIRED',
          message: 'Commit requires prior approval artifact'
        }
      };
    }

    const validation = readValidationResult(runId);
    if (config.policy?.commit_requires_successful_verify && validation?.status !== 'pass') {
      return {
        allowed: false,
        error: {
          error_code: 'SUCCESSFUL_VERIFY_REQUIRED',
          message: 'Commit requires successful verification'
        }
      };
    }
  }

  return {
    allowed: true,
    reviewer_role: reviewerRole
  };
}

export function getMissionRoomData(runId: string) {
  const runRoot = getRunRoot(runId);

  const planPath = path.join(runRoot, 'plan.json');
  const validationPath = path.join(runRoot, 'validation_result.json');
  const replayPath = path.join(runRoot, 'replay_manifest.json');
  const bundlePath = getBundlePath(runId);
  const artifactIndexPath = path.join(runRoot, 'artifact_index.json');
  const simulationPath = path.join(runRoot, 'simulation_result.json');
  const approvalPath = path.join(runRoot, 'approval_decision.json');
  const lastActionPath = path.join(runRoot, 'last_action.json');
  const provenancePath = path.join(runRoot, 'verification_provenance.json');

  return {
    run_id: runId,
    bundle: fileExists(bundlePath) ? readJsonFile(bundlePath) : null,
    plan: fileExists(planPath) ? readJsonFile(planPath) : null,
    validation_result: fileExists(validationPath) ? readJsonFile(validationPath) : null,
    replay_manifest: fileExists(replayPath) ? readJsonFile(replayPath) : null,
    artifact_index: fileExists(artifactIndexPath) ? readJsonFile(artifactIndexPath) : null,
    simulation_result: readJsonFileOrNull(simulationPath),
    approval_decision: readJsonFileOrNull(approvalPath),
    last_action: readJsonFileOrNull(lastActionPath),
    verification_provenance: readJsonFileOrNull(provenancePath)
  };
}

export function getLatestMissionRoomData() {
  const latestRunId = getLatestRunId();
  if (!latestRunId) {
    return {
      run_id: null,
      bundle: null,
      plan: null,
      validation_result: null,
      replay_manifest: null,
      artifact_index: null,
      simulation_result: null,
      approval_decision: null,
      last_action: null,
      verification_provenance: null
    };
  }
  return getMissionRoomData(latestRunId);
}

export function performRunAction(
  runId: string,
  action: 'simulate' | 'verify' | 'approve' | 'commit',
  options?: { reviewer_id?: string }
) {
  const policy = enforceActionPolicy(runId, action, options?.reviewer_id);
  if (!policy.allowed) {
    return {
      run_id: runId,
      action,
      status: 'blocked',
      ...policy.error
    };
  }

  const bundlePath = getBundlePath(runId);
  const bundle = readJsonFile<any>(bundlePath);

  let validationResult: any = undefined;
  if (action === 'verify') {
    validationResult = runValidation(repoRoot);
  }

  const nextBundle = mutateBundleForAction(bundle, action, {
    reviewer_id: options?.reviewer_id,
    reviewer_role: policy.reviewer_role,
    validation_result: validationResult
  });

  writeLatestBundle(runId, nextBundle);
  writeActionArtifacts(runId, action, nextBundle, {
    reviewer_id: options?.reviewer_id,
    reviewer_role: policy.reviewer_role,
    validation_result: validationResult
  });

  if (action === 'commit') {
    writeJsonFile(path.join(getRunRoot(runId), 'status_bundle.final.json'), nextBundle);
  }

  return {
    run_id: runId,
    action,
    status: 'applied',
    bundle_version: nextBundle.bundle_version,
    lifecycle_state: nextBundle.current_state?.lifecycle_state ?? 'unknown',
    reviewer_id: options?.reviewer_id ?? null,
    reviewer_role: policy.reviewer_role ?? null
  };
}