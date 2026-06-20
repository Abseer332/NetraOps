export default function SummaryBar({ t, summary }) {
  const items = [
    { key: 'total', cls: '', tcls: '', value: summary.total, label: t.summary.total },
    { key: 'online', cls: 'is-online', tcls: 't-online', value: summary.online, label: t.summary.online },
    { key: 'warning', cls: 'is-warning', tcls: 't-warning', value: summary.warning, label: t.summary.warning },
    { key: 'offline', cls: 'is-offline', tcls: 't-offline', value: summary.offline, label: t.summary.offline },
  ]
  return (
    <div className="summary">
      {items.map((it) => (
        <div key={it.key} className={`stat ${it.cls}`}>
          <span className="stat-label">{it.label}</span>
          <span className={`stat-value ${it.tcls}`}>{it.value}</span>
        </div>
      ))}
    </div>
  )
}
