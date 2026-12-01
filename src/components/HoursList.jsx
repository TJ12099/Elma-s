export default function HoursList({ hours }) {
  const filled = (hours || []).filter((row) => row.value && row.value.trim());
  if (!filled.length) return null;
  return (
    <dl className="hours">
      {filled.map((row) => (
        <div key={row.id}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
