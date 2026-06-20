import { Link } from 'react-router-dom'
import DeviceIcon from './DeviceIcon.jsx'
import StatusPill from './StatusPill.jsx'
import Sparkline from './Sparkline.jsx'
import { formatRelative } from '../content.js'

const SPARK_COLOR = {
  online: 'var(--online)',
  warning: 'var(--warning)',
  offline: 'var(--offline)',
}

export default function DeviceCard({ device, t, lang }) {
  return (
    <Link className="card" to={`/device/${device.id}`} aria-label={`${device.name} — ${t.card.open}`}>
      <div className="card-top">
        <div className="card-id">
          <span className="dev-icon">
            <DeviceIcon type={device.type} />
          </span>
          <span style={{ minWidth: 0 }}>
            <span className="card-name">{device.name}</span>
            <span className="card-type" style={{ display: 'block' }}>
              {t.type[device.type]}
            </span>
          </span>
        </div>
        <StatusPill status={device.status} label={t.status[device.status]} />
      </div>

      <div className="card-spark">
        <Sparkline data={device.spark} color={SPARK_COLOR[device.status]} />
      </div>

      <div className="card-foot">
        <div className="bw">
          <span className="meta-label">{t.card.bandwidth}</span>
          <span className="bw-value mono">
            {device.bandwidthMbps}
            <span>Mbps</span>
          </span>
        </div>
        <div className="seen">
          {t.card.lastSeen}
          <span className="mono">{formatRelative(device.lastSeen, lang)}</span>
        </div>
      </div>
    </Link>
  )
}
