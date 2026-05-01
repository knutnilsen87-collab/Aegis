export function ArtifactPanel(props: {
  title: string;
  data: unknown;
  emptyText?: string;
}) {
  const content =
    props.data === null || props.data === undefined
      ? props.emptyText ?? 'No data'
      : JSON.stringify(props.data, null, 2);

  return (
    <div className='card'>
      <strong>{props.title}</strong>
      <pre style={{ whiteSpace: 'pre-wrap', marginTop: 8, fontSize: 12, overflowX: 'auto' }}>
        {content}
      </pre>
    </div>
  );
}