// api.js — كل الاتصالات بالـ Backend في مكان واحد.
// محليًا: الطلبات بتروح لـ /api وبيحوّلها الـ Vite proxy للسيرفر على بورت 4000.
// في الإنتاج: لو VITE_API_URL متحدد بيستخدمه، وإلا بيطلب /api من نفس الدومين.

const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function request(path, options) {
  const res = await fetch(`${BASE}${path}`, options)
  if (!res.ok) {
    let detail = {}
    try {
      detail = await res.json()
    } catch {
      /* رد مش JSON */
    }
    const err = new Error(detail.message || `HTTP ${res.status}`)
    err.status = res.status
    throw err
  }
  return res.json()
}

export function fetchDevices() {
  return request('/api/devices')
}

export function fetchDevice(id) {
  return request(`/api/devices/${encodeURIComponent(id)}`)
}

export function patchDeviceStatus(id, status) {
  return request(`/api/devices/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })
}
