export default function ResourceLinks({ resources }) {
  if (!resources?.length) return null;

  return (
    <ul className="resource-list" aria-label="Project resources">
      {resources.map((resource) => (
        <li key={resource.href}>
          <a href={resource.href} target="_blank" rel="noreferrer">
            {resource.label}<span aria-hidden="true"> ↗</span>
          </a>
          {resource.note && <p>{resource.note}</p>}
        </li>
      ))}
    </ul>
  );
}
