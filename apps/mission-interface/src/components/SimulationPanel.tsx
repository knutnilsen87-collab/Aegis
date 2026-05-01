export function SimulationPanel(props: { simulation: any; bundle: any }) {
  return (
    <div className='panel'>
      <h4>Simulation View</h4>
      <div className='kv'>
        <div>Bundle version: {props.simulation?.bundle_version ?? props.bundle?.bundle_version ?? 'unknown'}</div>
        <div>Expected effect: {props.simulation?.expected_effect ?? 'No simulation yet'}</div>
        <div>Assumptions: {props.simulation?.assumptions?.join(', ') ?? 'None'}</div>
      </div>
    </div>
  );
}