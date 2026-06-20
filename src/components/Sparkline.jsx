// Sparkline — رسم خطي مصغّر من مصفوفة أرقام (بدون مكتبة، SVG خفيف للكروت).
export default function Sparkline({ data = [], color = 'var(--accent)' }) {
  const W = 100
  const H = 40
  const pad = 3

  if (!data.length || data.every((v) => v === 0)) {
    // خط ثابت (جهاز غير متصل أو بدون بيانات)
    return (
      <svg className="spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
           width="100%" height="100%" aria-hidden="true">
        <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="var(--border-strong)"
              strokeWidth="1.5" strokeDasharray="3 4" />
      </svg>
    )
  }

  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const stepX = (W - pad * 2) / (data.length - 1 || 1)
  const y = (v) => H - pad - ((v - min) / range) * (H - pad * 2)
  const pts = data.map((v, i) => [pad + i * stepX, y(v)])
  const line = pts.map(([x, yy]) => `${x.toFixed(1)},${yy.toFixed(1)}`).join(' ')
  const area = `${pad},${H} ${line} ${(pad + (data.length - 1) * stepX).toFixed(1)},${H}`
  const gid = `sg-${color.replace(/[^a-z]/gi, '')}`

  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
         width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${gid})`} />
      <polyline points={line} fill="none" stroke={color} strokeWidth="1.8"
                strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
