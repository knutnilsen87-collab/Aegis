export function VerificationPanel(props: { validation: any; provenance: any }) {
  return (
    <div className='panel'>
      <h4>Verification View</h4>
      <div className='kv'>
        <div>Status: {props.validation?.status ?? 'unknown'}</div>
        <div>Coverage: {props.validation?.coverage ?? 'unknown'}</div>
        <div>Provider: {props.provenance?.provider ?? props.validation?.provenance?.provider ?? 'unknown'}</div>
        <div>Pipeline: {props.provenance?.pipeline_name ?? props.validation?.provenance?.pipeline_name ?? 'unknown'}</div>
        <div>Executed at: {props.provenance?.executed_at ?? props.validation?.provenance?.executed_at ?? 'unknown'}</div>
      </div>
    </div>
  );
}