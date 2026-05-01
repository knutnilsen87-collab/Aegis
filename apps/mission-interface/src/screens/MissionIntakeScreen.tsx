import type { Mission } from '@aegis/mission-schema';

export function MissionIntakeScreen(props: {
  mission: Mission;
  setMission: (mission: Mission) => void;
}) {
  const mission = props.mission;

  return (
    <div className='panel'>
      <h3>Mission Intake</h3>
      <div className='grid2'>
        <div>
          <div className='label'>Title</div>
          <input
            className='input'
            value={mission.title}
            onChange={(e) => props.setMission({ ...mission, title: e.target.value })}
          />
        </div>
        <div>
          <div className='label'>Preferred autonomy</div>
          <select
            className='select'
            value={mission.preferred_autonomy}
            onChange={(e) =>
              props.setMission({
                ...mission,
                preferred_autonomy: e.target.value as Mission['preferred_autonomy']
              })
            }
          >
            <option value='manual'>manual</option>
            <option value='bounded'>bounded</option>
            <option value='autopilot'>autopilot</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <div className='label'>Objective</div>
        <textarea
          className='textarea'
          value={mission.objective}
          onChange={(e) => props.setMission({ ...mission, objective: e.target.value })}
        />
      </div>

      <div style={{ marginTop: 12 }}>
        <div className='label'>Risk class</div>
        <select
          className='select'
          value={mission.risk_class}
          onChange={(e) =>
            props.setMission({
              ...mission,
              risk_class: e.target.value as Mission['risk_class']
            })
          }
        >
          <option value='low'>low</option>
          <option value='medium'>medium</option>
          <option value='high'>high</option>
        </select>
      </div>
    </div>
  );
}