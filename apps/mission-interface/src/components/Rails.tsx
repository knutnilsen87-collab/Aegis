export function WhyRail(props: { bundle: any; plan: any }) {
  return (
    <div className='panel'>
      <h4>Why Rail</h4>
      <div className='kv'>
        <div>Hva skjer nå: {props.bundle?.current_state?.lifecycle_state ?? 'unknown'}</div>
        <div>Hvorfor: {props.plan?.summary ?? 'No plan summary'}</div>
        <div>Forventet effekt: {props.plan?.proposed_change ?? 'Unknown'}</div>
        <div>Alternativ bane: Replay / Postmortem</div>
      </div>
    </div>
  );
}

export function TrustRail(props: { bundle: any; validation: any }) {
  return (
    <div className='panel'>
      <h4>Trust Rail</h4>
      <div className='kv'>
        <div>Risk / residual: {props.bundle?.verification_layer?.residual_risk ?? 'unknown'}</div>
        <div>Evidence quality: medium</div>
        <div>Coverage status: {props.bundle?.verification_layer?.coverage_status ?? 'unknown'}</div>
        <div>Approval state: {props.bundle?.trust_layer?.approval_recommendation ?? 'unknown'}</div>
        <div>Verification: {props.validation?.status ?? props.bundle?.verification_layer?.verification_status ?? 'unknown'}</div>
      </div>
    </div>
  );
}

export function MemoryRail(props: { replay: any; artifactIndex: any }) {
  return (
    <div className='panel'>
      <h4>Memory Rail</h4>
      <div className='kv'>
        <div>Replay manifest: {props.replay?.replay_manifest_id ?? 'missing'}</div>
        <div>Known artifact paths: {props.artifactIndex?.paths ? Object.keys(props.artifactIndex.paths).join(', ') : 'none'}</div>
        <div>Persistence mode: artifact-backed</div>
      </div>
    </div>
  );
}