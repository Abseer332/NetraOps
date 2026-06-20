// app.js — تطبيق Express نفسه (بدون listen)، عشان نقدر نستخدمه:
//   - محليًا: server.js بيعمله listen.
//   - على Vercel: api/index.js بيصدّره كـ serverless function.

import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { advance, getState, getDevice, updateStatus } from './simulation.js'

const VALID_STATUSES = ['online', 'warning', 'offline']
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN

const app = express()
app.disable('x-powered-by')

// CORS: محدد بمتغير بيئة لو موجود، وإلا مفتوح (مناسب لما الواجهة والـ API على نفس الدومين).
const corsOrigin = ALLOWED_ORIGIN ? ALLOWED_ORIGIN.split(',').map((s) => s.trim()) : true
app.use(cors({ origin: corsOrigin }))

// حد أقصى لحجم الـ body
app.use(express.json({ limit: '10kb' }))

// Rate limiting على التعديلات
const writeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'too_many_requests', message: 'طلبات كتير في وقت قصير، جرّب تاني بعد شوية.' },
})

// ---------- Helpers ----------
function summarize(devices) {
  const s = { total: devices.length, online: 0, warning: 0, offline: 0 }
  for (const d of devices) s[d.status] += 1
  return s
}
function toListItem(d) {
  return {
    id: d.id, name: d.name, type: d.type, ip: d.ip, status: d.status,
    location: d.location, lastSeen: d.lastSeen, bandwidthMbps: d.bandwidthMbps,
    spark: d.history.slice(-12).map((p) => p.mbps),
  }
}

// ---------- Routes ----------
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() })
})

app.get('/api/devices', (_req, res) => {
  advance() // قدّم المحاكاة حسب الوقت المنقضي
  const state = getState()
  res.json({
    devices: state.devices.map(toListItem),
    network: state.network,
    summary: summarize(state.devices),
    updatedAt: new Date().toISOString(),
  })
})

app.get('/api/devices/:id', (req, res) => {
  advance()
  const device = getDevice(req.params.id)
  if (!device) return res.status(404).json({ error: 'not_found', message: 'الجهاز غير موجود.' })
  res.json({ device })
})

app.patch('/api/devices/:id', writeLimiter, (req, res) => {
  const { status } = req.body || {}
  if (typeof status !== 'string' || !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: 'invalid_status',
      message: `الحالة لازم تكون واحدة من: ${VALID_STATUSES.join(', ')}.`,
    })
  }
  const device = updateStatus(req.params.id, status)
  if (!device) return res.status(404).json({ error: 'not_found', message: 'الجهاز غير موجود.' })
  res.json({ device })
})

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'not_found', message: 'المسار غير موجود.' })
})

export default app
