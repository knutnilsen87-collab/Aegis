export const mockMissionRoomData = {
  run_id: 'RUN-DEMO',
  bundle: {
    current_state: {
      lifecycle_state: 'planned',
      blocked: false,
      partial: false,
      terminal_state: false
    },
    trust_layer: {
      confidence_overall: 0.84,
      approval_recommendation: 'review_recommended'
    },
    verification_layer: {
      verification_status: 'pending',
      coverage_status: 'unknown',
      residual_risk: 'medium'
    },
    action_layer: {
      recommended_next_action: 'execute_validation',
      rollback_ready: true
    }
  },
  plan: {
    summary: 'Investigate and fix task with minimal patch.',
    files_to_inspect: ['src/auth.ts', 'tests/auth.test.ts'],
    proposed_change: 'Adjust expiry boundary comparison.',
    validation_plan: ['pnpm test', 'pnpm typecheck'],
    rollback_strategy: 'restore checkpoint and revert patch'
  },
  validation_result: null,
  replay_manifest: {
    replay_manifest_id: 'RM-DEMO'
  },
  artifact_index: {
    paths: {
      plan: 'plan.json',
      replay_manifest: 'replay_manifest.json'
    }
  }
};