export function ApprovalPanel(props: { approval: any; bundle: any }) {
  return (
    <div className='panel'>
      <h4>Approval View</h4>
      <div className='kv'>
        <div>Decision: {props.approval?.decision ?? 'Pending'}</div>
        <div>Approved at: {props.approval?.approved_at ?? 'N/A'}</div>
        <div>Bundle version: {props.approval?.bundle_version ?? props.bundle?.bundle_version ?? 'unknown'}</div>
        <div>Reviewer id: {props.approval?.reviewer_id ?? 'N/A'}</div>
        <div>Reviewer role: {props.approval?.reviewer_role ?? 'N/A'}</div>
      </div>
    </div>
  );
}