export default function StatusBadge({ tone = "planned", label, dot = true }) {
  return (
    <span className={`badge badge--${tone}`}>
      {dot && <span className="badge-dot" aria-hidden="true" />}
      {label}
    </span>
  );
}
