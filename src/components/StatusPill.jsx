export default function StatusPill({ status, label }) {
  return (
    <span className={`pill ${status}`}>
      <span className="dot" aria-hidden="true" />
      {label}
    </span>
  )
}
