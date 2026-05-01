import type { AgentCard } from '@aegis/mission-schema';

export function AgentPanel(props: { agents: AgentCard[] }) {
  return (
    <div className='panel'>
      <h3>Visible Agents</h3>
      <div className='stack'>
        {props.agents.map((agent) => (
          <div key={agent.agent_id} className='card'>
            <div><strong>{agent.role}</strong></div>
            <div className='muted'>{agent.mandate}</div>
            <div className='kv'>
              <div>Uncertainty: {agent.uncertainty}</div>
              <div>Blocker: {agent.blocker_state}</div>
              <div>Next owner: {agent.next_owner}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}