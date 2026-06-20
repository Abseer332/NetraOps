// simulation.js — محاكاة حالة الشبكة في الذاكرة، بتتقدّم حسب الوقت المنقضي (lazy advance).
//
// ليه الطريقة دي؟ في بيئة الـ serverless (زي Vercel) مفيش عملية مستمرة في الخلفية
// ولا ملف يتكتب فيه. فبدل ما نشغّل setInterval، بنحسب كل ما يجيلنا طلب «كام تِك (4 ثواني)
// عدّى من آخر تحديث» ونطبّقهم دفعة واحدة. النتيجة: الداتا بتفضل حيّة وبتتغير مع الوقت،
// والحالة بتفضل محفوظة طول ما النسخة شغّالة (warm)، وبتترجع لنقطة البداية لو النسخة نامت.

import { SEED_DEVICES } from './seedData.js'

export const TICK_MS = 4000
export const HISTORY_MAX = 40
const NETWORK_MAX = 48
const MAX_CATCHUP = HISTORY_MAX // أقصى عدد تِكات نعوّضها في الطلب الواحد

const clamp = (n, min, max) => Math.max(min, Math.min(max, n))
const round = Math.round

let state = null // { devices, network }
let lastTick = 0

// ===== التهيئة =====
function buildInitial() {
  const now = Date.now()
  const devices = SEED_DEVICES.map((d) => {
    const offline = d.status === 'offline'
    const history = []
    for (let i = 0; i < HISTORY_MAX; i++) {
      const t = new Date(now - (HISTORY_MAX - 1 - i) * TICK_MS).toISOString()
      const jitter = offline ? 0 : round((Math.random() - 0.5) * d.baseMbps * 0.25)
      history.push({ t, mbps: offline ? 0 : Math.max(0, d.baseMbps + jitter) })
    }
    return {
      ...d,
      bandwidthMbps: offline ? 0 : d.baseMbps,
      lastSeen: offline ? new Date(now - 5 * 60 * 1000).toISOString() : new Date(now).toISOString(),
      uptimeSeconds: offline ? 0 : Math.floor(Math.random() * 800000) + 3600,
      history,
    }
  })

  const network = []
  for (let i = 0; i < NETWORK_MAX; i++) {
    const t = new Date(now - (NETWORK_MAX - 1 - i) * TICK_MS).toISOString()
    let total = 0
    for (const d of devices) if (d.status !== 'offline') total += d.baseMbps
    network.push({ t, totalMbps: total })
  }

  state = { devices, network }
  lastTick = now
}

function ensure() {
  if (!state) buildInitial()
}

// ===== منطق تغيير الحالة (مشترك بين المحاكاة والتحديث اليدوي) =====
export function applyStatusChange(device, status) {
  const wasOffline = device.status === 'offline'
  device.status = status
  if (status === 'offline') {
    device.bandwidthMbps = 0
    device.uptimeSeconds = 0
  } else {
    device.lastSeen = new Date().toISOString()
    if (wasOffline) device.bandwidthMbps = round(device.baseMbps * 0.6)
  }
}

function maybeFlip(device) {
  const r = Math.random()
  switch (device.status) {
    case 'online':
      if (r < 0.015) return applyStatusChange(device, 'offline')
      if (r < 0.06) return applyStatusChange(device, 'warning')
      break
    case 'warning':
      if (r < 0.08) return applyStatusChange(device, 'offline')
      if (r < 0.45) return applyStatusChange(device, 'online')
      break
    case 'offline':
      if (r < 0.18) return applyStatusChange(device, 'online')
      break
  }
}

// تِك واحد للمحاكاة
function step(tickTime) {
  const t = new Date(tickTime).toISOString()
  let total = 0
  for (const d of state.devices) {
    maybeFlip(d)
    if (d.status === 'offline') {
      d.bandwidthMbps = 0
    } else {
      const ceiling = d.status === 'warning' ? d.baseMbps * 1.9 : d.baseMbps * 1.35
      const drift = (Math.random() - 0.5) * d.baseMbps * 0.3
      d.bandwidthMbps = round(clamp(d.bandwidthMbps + drift, d.baseMbps * 0.3, ceiling))
      d.lastSeen = t
      d.uptimeSeconds += TICK_MS / 1000
      total += d.bandwidthMbps
    }
    d.history.push({ t, mbps: d.bandwidthMbps })
    if (d.history.length > HISTORY_MAX) d.history.shift()
  }
  state.network.push({ t, totalMbps: round(total) })
  if (state.network.length > NETWORK_MAX) state.network.shift()
}

// تقديم المحاكاة بقدر الوقت اللي عدّى من آخر تِك
export function advance(now = Date.now()) {
  ensure()
  let ticks = Math.floor((now - lastTick) / TICK_MS)
  if (ticks <= 0) return
  ticks = Math.min(ticks, MAX_CATCHUP)
  for (let i = 0; i < ticks; i++) {
    lastTick += TICK_MS
    step(lastTick)
  }
}

// ===== واجهات القراءة/الكتابة =====
export function getState() {
  ensure()
  return state
}

export function getDevice(id) {
  ensure()
  return state.devices.find((d) => d.id === id) || null
}

export function updateStatus(id, status) {
  ensure()
  const device = state.devices.find((d) => d.id === id)
  if (!device) return null
  applyStatusChange(device, status)
  return device
}
