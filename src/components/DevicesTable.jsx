import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import DeviceIcon from './DeviceIcon.jsx'
import StatusPill from './StatusPill.jsx'
import { Flatline } from '../illustrations.jsx'
import { formatRelative } from '../content.js'

const FILTERS = ['all', 'online', 'warning', 'offline']

export default function DevicesTable({ devices, t, lang }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return devices.filter((d) => {
      if (filter !== 'all' && d.status !== filter) return false
      if (!q) return true
      return d.name.toLowerCase().includes(q) || d.ip.toLowerCase().includes(q)
    })
  }, [devices, filter, query])

  return (
    <div>
      <div className="table-controls">
        <div className="search">
          <Search className="s-icon" size={16} strokeWidth={1.8} aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.table.search}
            aria-label={t.table.search}
          />
        </div>
        <div className="filters" role="group" aria-label={t.table.status}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`chip ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f !== 'all' && <span className={`dot ${f}`} aria-hidden="true" />}
              {f === 'all' ? t.table.all : t.status[f]}
            </button>
          ))}
        </div>
        <span className="count-note">
          {rows.length} {t.table.countLabel}
        </span>
      </div>

      <div className="table-wrap">
        {rows.length === 0 ? (
          <div className="table-empty">
            <Flatline />
            {t.table.empty}
          </div>
        ) : (
          <table className="devices">
            <thead>
              <tr>
                <th>{t.table.device}</th>
                <th>{t.table.type}</th>
                <th>{t.table.ip}</th>
                <th>{t.table.status}</th>
                <th>{t.table.bandwidth}</th>
                <th>{t.table.lastSeen}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr
                  key={d.id}
                  onClick={() => navigate(`/device/${d.id}`)}
                  tabIndex={0}
                  role="link"
                  aria-label={`${d.name} — ${t.card.open}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      navigate(`/device/${d.id}`)
                    }
                  }}
                >
                  <td>
                    <span className="td-name">
                      <span className="mini-icon">
                        <DeviceIcon type={d.type} size={16} />
                      </span>
                      {d.name}
                    </span>
                  </td>
                  <td style={{ color: 'var(--muted)' }}>{t.type[d.type]}</td>
                  <td className="mono">{d.ip}</td>
                  <td>
                    <StatusPill status={d.status} label={t.status[d.status]} />
                  </td>
                  <td className="mono">
                    {d.bandwidthMbps} <span style={{ color: 'var(--muted)', fontSize: 11 }}>Mbps</span>
                  </td>
                  <td style={{ color: 'var(--muted)' }} className="mono">
                    {formatRelative(d.lastSeen, lang)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
