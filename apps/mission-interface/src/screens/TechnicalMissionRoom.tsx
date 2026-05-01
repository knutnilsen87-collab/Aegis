import type { AgentCard, WorkspaceSchema } from '@aegis/mission-schema';
import { ActionBar } from '../components/ActionBar';
import { AgentPanel } from '../components/AgentPanel';
import { ApprovalPanel } from '../components/ApprovalPanel';
import { ArtifactPanel } from '../components/ArtifactPanel';
import { MemoryRail, TrustRail, WhyRail } from '../components/Rails';
import { SimulationPanel } from '../components/SimulationPanel';
import { VerificationPanel } from '../components/VerificationPanel';

export function TechnicalMissionRoom(props: {
  schema: WorkspaceSchema;
  agents: AgentCard[];
  roomData: {
    run_id: string | null;
    bundle: any;
    plan: any;
    validation_result: any;
    replay_manifest: any;
    artifact_index: any;
    simulation_result: any;
    approval_decision: any;
    last_action: any;
    verification_provenance: any;
  };
  onRefresh?: () => void;
}) {
  const {
    bundle,
    plan,
    validation_result,
    replay_manifest,
    artifact_index,
    simulation_result,
    approval_decision,
    last_action,
    verification_provenance,
    run_id
  } = props.roomData;

  return (
    <div className='room-layout'>
      <div className='stack'>
        <div className='panel'>
          <h3>Process Lane</h3>
          <div className='kv'>
            <div>Run id: {run_id ?? 'none'}</div>
            <div>Workspace type: {props.schema.workspace_type}</div>
            <div>Disclosure: {props.schema.disclosure_level}</div>
            <div>Mode: {props.schema.current_mode}</div>
            <div>Bundle state: {bundle?.current_state?.lifecycle_state ?? 'unknown'}</div>
            <div>Last action: {last_action?.action ?? 'none'}</div>
          </div>
        </div>
        <AgentPanel agents={props.agents} />
      </div>

      <div className='stack'>
        <div className='panel'>
          <h3>Artifact Studio</h3>
          <div className='grid2'>
            <ArtifactPanel title='Plan' data={plan} emptyText='No plan loaded' />
            <ArtifactPanel title='Validation Result' data={validation_result} emptyText='Validation not available yet' />
            <ArtifactPanel title='Replay Manifest' data={replay_manifest} emptyText='No replay manifest loaded' />
            <ArtifactPanel title='Artifact Index' data={artifact_index} emptyText='No artifact index loaded' />
          </div>
        </div>

        <SimulationPanel simulation={simulation_result} bundle={bundle} />
        <VerificationPanel validation={validation_result} provenance={verification_provenance} />
        <ApprovalPanel approval={approval_decision} bundle={bundle} />

        <ActionBar
          schema={props.schema}
          bundle={bundle}
          runId={run_id}
          onActionComplete={props.onRefresh}
        />
      </div>

      <div className='stack'>
        <WhyRail bundle={bundle} plan={plan} />
        <TrustRail bundle={bundle} validation={validation_result} />
        <MemoryRail replay={replay_manifest} artifactIndex={artifact_index} />
      </div>
    </div>
  );
}