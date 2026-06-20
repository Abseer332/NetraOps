import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

const timeLabel = (iso) => {
  const d = new Date(iso)
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}
const shortTime = (iso) => {
  const d = new Date(iso)
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

function ChartTip({ active, payload, t }) {
  if (!active || !payload || !payload.length) return null
  const p = payload[0].payload
  return (
    <div className="chart-tip">
      <div className="mono">
        {Math.round(payload[0].value)} {t.chart.unit}
      </div>
      <div className="mono" style={{ color: 'var(--muted)', fontSize: 12, marginTop: 2 }}>
        {timeLabel(p.t)}
      </div>
    </div>
  )
}

export default function BandwidthChart({ data = [], t, dataKey = 'totalMbps' }) {
  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 6, bottom: 0, left: -8 }}>
          <defs>
            <linearGradient id="bwfill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
          <XAxis
            dataKey="t"
            tickFormatter={shortTime}
            tick={{ fill: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
            stroke="var(--border)"
            minTickGap={48}
            tickMargin={8}
          />
          <YAxis
            tick={{ fill: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
            stroke="var(--border)"
            width={48}
            tickMargin={4}
          />
          <Tooltip content={<ChartTip t={t} />} cursor={{ stroke: 'var(--border-strong)' }} />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke="var(--accent)"
            strokeWidth={2}
            fill="url(#bwfill)"
            isAnimationActive={false}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
