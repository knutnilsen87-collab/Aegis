export type WorkspaceType =
  | 'intake_room'
  | 'technical_mission_room'
  | 'replay_postmortem_room';

export type CommitBoundaryState =
  | 'draft'
  | 'simulate'
  | 'verify'
  | 'approve'
  | 'commit'
  | 'rollback';

export interface Mission {
  mission_id: string;
  title: string;
  objective: string;
  constraints: string[];
  non_goals: string[];
  success_criteria: string[];
  risk_class: 'low' | 'medium' | 'high';
  budget?: string;
  preferred_autonomy: 'manual' | 'bounded' | 'autopilot';
  stakeholder_mode?: 'solo' | 'team' | 'review_heavy';
  artifact_preferences?: string[];
}

export interface AgentCard {
  agent_id: string;
  role:
    | 'orchestrator'
    | 'researcher_mapper'
    | 'planner'
    | 'builder'
    | 'critic_reviewer'
    | 'safety_policy'
    | 'memory';
  mandate: string;
  inputs: string[];
  outputs: string[];
  uncertainty: string;
  blocker_state: 'none' | 'soft_block' | 'hard_block';
  recommendation_state: 'idle' | 'recommend' | 'approve' | 'block';
  next_owner: string;
}

export interface WorkspaceSchema {
  workspace_schema_id: string;
  workspace_type: WorkspaceType;
  layout_regions: string[];
  primary_artifacts: string[];
  visible_agents: string[];
  visible_rails: Array<'why' | 'trust' | 'memory'>;
  action_palette: string[];
  approval_policy: 'none' | 'optional' | 'required';
  simulation_policy: 'hidden' | 'available' | 'required';
  disclosure_level: 'compact' | 'balanced' | 'expanded';
  current_mode: 'frame' | 'map' | 'plan' | 'simulate' | 'verify' | 'approve' | 'commit' | 'review';
  commit_boundary_state: CommitBoundaryState;
}