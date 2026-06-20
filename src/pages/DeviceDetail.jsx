import { useEffect, useState, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import DeviceIcon from '../components/DeviceIcon.jsx'
import StatusPill from '../components/StatusPill.jsx'
import BandwidthChart from '../components/BandwidthChart.jsx'
import { fetchDevice, patchDeviceStatus } from '../api.js'
import { formatRelative, formatUptime } from '../content.js'

const STATUSES = ['online', 'warning', 'offline']

export default function DeviceDetail({ t, lang }) {
  const { id } = useParams()
  const [device, setDevice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [updateError, setUpdateError] = useState(false)

  const load = useCallback(async () => {
    try {
      const { device } = await fetchDevice(id)
      setDevice(device)
      setNotFound(false)
    } catch (err) {
      if (err.status === 404) setNotFound(true)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    setLoading(true)
    load()
    const timer = setInterval(load, 4000)
    return () => clearInterval(timer)
  }, [load])

  async function setStatus(status) {
    setUpdating(true)
    setUpdateError(false)
    try {
      const { device } = await patchDeviceStatus(id, status)
      setDevice(device)
    } catch {
      setUpdateError(true)
    } finally {
      setUpdating(false)
    }
  }

  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft

  if (loading) {
    return (
      <div className="state">
        <div className="spinner" />
        <p>{t.common.loading}</p>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="state">
        <p>{t.detail.notFound}</p>
        <Link className="btn" to="/">
          <BackArrow size={16} strokeWidth={1.9} aria-hidden="true" />
          {t.detail.back}
        </Link>
      </div>
    )
  }

  const history = (device.history || []).map((p) => ({ t: p.t, mbps: p.mbps }))

  return (
    <div className="fade-in">
      <Link className="back-link" to="/">
        <BackArrow size={16} strokeWidth={1.9} aria-hidden="true" />
        {t.detail.back}
      </Link>

      <div className="detail-head">
        <span className="dev-icon">
          <DeviceIcon type={device.type} size={26} />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1>{device.name}</h1>
          <div className="ip mono">{device.ip}</div>
        </div>
        <StatusPill status={device.status} label={t.status[device.status]} />
      </div>

      <div className="detail-grid">
        <div>
          <div className="section-head">
            <h2>{t.detail.history}</h2>
            <span className="sub">{t.chart.unit}</span>
          </div>
          <div className="panel">
            <BandwidthChart data={history} t={t} dataKey="mbps" />
          </div>
        </div>

        <div>
          <div className="section-head">
            <h2>{t.detail.overview}</h2>
          </div>
          <dl className="kv">
            <div>
              <dt>{t.detail.type}</dt>
              <dd>{t.type[device.type]}</dd>
            </div>
            <div>
              <dt>{t.detail.location}</dt>
              <dd>{device.location}</dd>
            </div>
            <div>
              <dt>{t.detail.uptime}</dt>
              <dd className="mono">
                {device.status === 'offline' ? '—' : formatUptime(device.uptimeSeconds, lang)}
              </dd>
            </div>
            <div>
              <dt>{t.detail.lastSeen}</dt>
              <dd className="mono">{formatRelative(device.lastSeen, lang)}</dd>
            </div>
          </dl>

          <div className="section-head" style={{ marginTop: 22 }}>
            <h2>{t.detail.controls}</h2>
          </div>
          <p className="sub" style={{ color: 'var(--muted)', fontSize: 13 }}>
            {t.detail.controlsHint}
          </p>
          <div className="controls">
            {STATUSES.map((s) => (
              <button
                key={s}
                className={`btn is-${s} ${device.status === s ? 'current' : ''}`}
                disabled={updating || device.status === s}
                onClick={() => setStatus(s)}
              >
                <span className="dot" aria-hidden="true" />
                {t.detail[`set${s[0].toUpperCase()}${s.slice(1)}`]}
              </button>
            ))}
          </div>
          {updating && <p className="sub" style={{ marginTop: 8 }}>{t.detail.updating}</p>}
          {updateError && <p className="err-text">{t.detail.updateError}</p>}
        </div>
      </div>
    </div>
  )
}
