export default function MetricDisplay({ metrics, compact = false }) {
  return (
    <div className={`metric-grid${compact ? " metric-grid-compact" : ""}`}>
      {metrics.map((metric) => (
        <article className="metric-card" key={`${metric.value}-${metric.label}`}>
          <p className="metric-value">{metric.value}</p>
          <h3>{metric.label}</h3>
          <p className="metric-context">{metric.context}</p>
        </article>
      ))}
    </div>
  );
}
