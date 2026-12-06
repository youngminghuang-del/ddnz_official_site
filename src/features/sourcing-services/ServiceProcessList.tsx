type ProcessStep = {
  title: string;
  summary: string;
  record?: string;
};

export default function ServiceProcessList({ steps, recordLabel }: {
  steps: readonly ProcessStep[];
  recordLabel?: string;
}) {
  return (
    <ol className="service-process-list" role="list">
      {steps.map(({ title, summary, record }, index) => (
        <li className="service-process-step" key={title}>
          <bdi className="service-process-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</bdi>
          <div className="service-process-copy">
            <h3>{title}</h3>
            <p>{summary}</p>
            {record && <dl className="service-process-record"><dt>{recordLabel}</dt><dd>{record}</dd></dl>}
          </div>
        </li>
      ))}
    </ol>
  );
}
