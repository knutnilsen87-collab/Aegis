import type { WorkspaceSchema } from '@aegis/mission-schema';
import { postAction } from '../data/api';

export function ActionBar(props: {
  schema: WorkspaceSchema;
  bundle: any;
  runId: string | null;
  onActionComplete?: () => void;
}) {
  const approval = props.bundle?.trust_layer?.approval_recommendation ?? 'unknown';
  const nextAction = props.bundle?.action_layer?.recommended_next_action ?? 'unknown';
  const lifecycle = props.bundle?.current_state?.lifecycle_state ?? 'unknown';

  async function handleAction(action: string) {
    if (!props.runId) return;

    if (
      action === 'Simulate' ||
      action === 'Verify' ||
      action === 'Approve' ||
      action === 'Commit'
    ) {
      await postAction(
        props.runId,
        action.toLowerCase() as 'simulate' | 'verify' | 'approve' | 'commit'
      );

      props.onActionComplete?.();
    }
  }

  return (
    <div className='panel'>
      <h4>Commit Boundary</h4>
      <div className='kv'>
        <div>Lifecycle: {lifecycle}</div>
        <div>Current state: {props.schema.commit_boundary_state}</div>
        <div>Approval: {approval}</div>
        <div>Recommended next: {nextAction}</div>
      </div>
      <div className='action-bar'>
        {props.schema.action_palette.map((action) => (
          <button
            key={action}
            className='action-btn'
            onClick={() => handleAction(action)}
            disabled={!props.runId}
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}