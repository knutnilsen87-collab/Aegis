export type LifecycleState =
  | 'created'
  | 'classified'
  | 'mapped'
  | 'planned'
  | 'gated'
  | 'executing'
  | 'verifying'
  | 'reviewing'
  | 'succeeded'
  | 'partial'
  | 'failed'
  | 'rolled_back'
  | 'blocked';

export type ApprovalRecommendation =
  | 'auto_allowed'
  | 'review_recommended'
  | 'review_required'
  | 'dual_review_required'
  | 'blocked_without_manual_override';

export interface Task {
  task_id: string;
  domain: 'aegiscode';
  task_type: 'bugfix' | 'build_repair' | 'type_repair' | 'config_repair';
  repo_id: string;
  goal: string;
  constraints?: string[];
}

export interface Run {
  run_id: string;
  task_id: string;
  workflow: string;
  current_state: LifecycleState;
  terminal_outcome?: 'succeeded' | 'partial' | 'failed' | 'rolled_back' | 'blocked';
}

export interface Plan {
  plan_id: string;
  run_id: string;
  summary: string;
  files_to_inspect: string[];
  proposed_change: string;
  validation_plan: string[];
  rollback_strategy: string;
  risk_notes?: string[];
}

export interface ReplayManifest {
  replay_manifest_id: string;
  run_id: string;
  artifact_refs: string[];
  created_at: string;
}

export interface StatusBundle {
  bundle_id: string;
  bundle_version: number;
  task_id: string;
  run_id: string;
  workflow: string;
  current_state: {
    lifecycle_state: LifecycleState;
    blocked: boolean;
    partial: boolean;
    terminal_state: boolean;
  };
  summary: {
    short_summary: string;
    technical_summary: string;
    user_visible_summary: string;
  };
  verification_layer: {
    verification_status: 'pending' | 'pass' | 'partial_pass' | 'fail';
    coverage_status: 'unknown' | 'partial' | 'adequate' | 'insufficient';
    residual_risk: 'low' | 'medium' | 'high';
  };
  trust_layer: {
    confidence_overall: number;
    approval_recommendation: ApprovalRecommendation;
  };
  action_layer: {
    recommended_next_action: string;
    rollback_ready: boolean;
  };
}