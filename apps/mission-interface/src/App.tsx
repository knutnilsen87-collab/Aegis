import { useEffect, useMemo, useState } from 'react';
import type { AgentCard, Mission } from '@aegis/mission-schema';
import { compileWorkspaceSchema } from '@aegis/workspace-compiler';
import {
  loadMissionRoomData,
  loadRuns,
  type MissionRoomPayload
} from './data/api';
import { MissionIntakeScreen } from './screens/MissionIntakeScreen';
import { ReplayPostmortemScreen } from './screens/ReplayPostmortemScreen';
import { TechnicalMissionRoom } from './screens/TechnicalMissionRoom';

type View = 'intake' | 'mission' | 'replay';

const initialMission: Mission = {
  mission_id: 'MISSION-001',
  title: 'Fix failing auth boundary test',
  objective: 'Repair a bounded test failure with minimal patch and explicit validation',
  constraints: ['minimal patch', 'no public API changes'],
  non_goals: ['broad refactor'],
  success_criteria: ['targeted validation passes', 'residual risk understood'],
  risk_class: 'medium',
  budget: 'small',
  preferred_autonomy: 'bounded',
  stakeholder_mode: 'solo',
  artifact_preferences: ['plan', 'diff', 'validation_result', 'review_result']
};

const agents: AgentCard[] = [
  {
    agent_id: 'A-1',
    role: 'orchestrator',
    mandate: 'Own flow and state transitions',
    inputs: ['mission', 'status_bundle'],
    outputs: ['current mode', 'next action'],
    uncertainty: 'low',
    blocker_state: 'none',
    recommendation_state: 'recommend',
    next_owner: 'planner'
  },
  {
    agent_id: 'A-2',
    role: 'planner',
    mandate: 'Propose plan and validation strategy',
    inputs: ['repo map', 'constraints'],
    outputs: ['plan', 'validation plan'],
    uncertainty: 'medium',
    blocker_state: 'none',
    recommendation_state: 'recommend',
    next_owner: 'builder'
  },
  {
    agent_id: 'A-3',
    role: 'safety_policy',
    mandate: 'Flag risk and approval requirements',
    inputs: ['changed surfaces', 'risk class'],
    outputs: ['approval posture'],
    uncertainty: 'medium',
    blocker_state: 'soft_block',
    recommendation_state: 'approve',
    next_owner: 'user'
  }
];

export function App() {
  const [view, setView] = useState<View>('mission');
  const [mission, setMission] = useState<Mission>(initialMission);
  const [roomData, setRoomData] = useState<MissionRoomPayload | null>(null);
  const [runs, setRuns] = useState<string[]>([]);
  const [selectedRunId, setSelectedRunId] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  const schema = useMemo(() => compileWorkspaceSchema(mission), [mission]);

  async function refresh(runId?: string) {
    try {
      setError(null);
      const [payload, runIds] = await Promise.all([
        loadMissionRoomData(runId),
        loadRuns()
      ]);
      setRoomData(payload);
      setRuns(runIds);
      if (!selectedRunId && payload.run_id) {
        setSelectedRunId(payload.run_id);
      }
    } catch (err: any) {
      setError(err?.message ?? 'Unknown error');
    }
  }

  useEffect(() => {
    refresh(selectedRunId);
  }, [selectedRunId]);

  function handleMissionCreated(runId: string | null) {
    if (runId) {
      setSelectedRunId(runId);
    }
    setView('mission');
  }

  return (
    <div className='app-shell'>
      <div className='topbar'>
        <strong>Aegis Mission Interface</strong>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <select
            className='select'
            style={{ width: 220 }}
            value={selectedRunId ?? ''}
            onChange={(e) => setSelectedRunId(e.target.value || undefined)}
          >
            <option value=''>Latest run</option>
            {runs.map((runId) => (
              <option key={runId} value={runId}>{runId}</option>
            ))}
          </select>

          <div className='tabs'>
            <button className={	ab-btn } onClick={() => setView('intake')}>
              Intake
            </button>
            <button className={	ab-btn } onClick={() => setView('mission')}>
              Mission Room
            </button>
            <button className={	ab-btn } onClick={() => setView('replay')}>
              Replay
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div style={{ padding: 12 }}>
          <div className='panel'>Error: {error}</div>
        </div>
      )}

      {!error && view === 'intake' && (
        <div style={{ padding: 12 }}>
          <MissionIntakeScreen
            mission={mission}
            setMission={setMission}
            onMissionCreated={handleMissionCreated}
          />
        </div>
      )}

      {!error && view === 'mission' && roomData && (
        <TechnicalMissionRoom
          schema={schema}
          agents={agents}
          roomData={roomData}
          onRefresh={() => refresh(selectedRunId)}
        />
      )}

      {!error && view === 'mission' && !roomData && (
        <div style={{ padding: 12 }}>
          <div className='panel'>Loading mission room...</div>
        </div>
      )}

      {!error && view === 'replay' && (
        <div style={{ padding: 12 }}>
          <ReplayPostmortemScreen />
        </div>
      )}
    </div>
  );
}