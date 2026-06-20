import { useCallback, useEffect, useRef, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import AlertToasts from './components/AlertToasts.jsx'
import Dashboard from './pages/Dashboard.jsx'
import DeviceDetail from './pages/DeviceDetail.jsx'
import { fetchDevices } from './api.js'
import { STRINGS } from './content.js'

const POLL_MS = 4000

// ⬇️ الاسم اللي بيظهر في الفوتر (في معرض الأعمال)
const BUILDER = 'Abdalrman Yasser'

const getInitial = (key, fallback, valid) => {
  try {
    const v = localStorage.getItem(key)
    return v && valid.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [lang, setLang] = useState(() => getInitial('netraops:lang', 'en', ['en', 'ar']))
  const [theme, setTheme] = useState(() => getInitial('netraops:theme', 'dark', ['dark', 'light']))

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [live, setLive] = useState(true)
  const [toasts, setToasts] = useState([])
  const prevStatus = useRef(null) // Map<id, status> — للكشف عن التحوّل لـ offline
  const hasData = useRef(false)

  const t = STRINGS[lang]

  // تطبيق اللغة والاتجاه والثيم على المستند
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    try {
      localStorage.setItem('netraops:lang', lang)
    } catch { /* تجاهل */ }
  }, [lang, t.dir])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('netraops:theme', theme)
    } catch { /* تجاهل */ }
  }, [theme])

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((x) => x.id !== id))
  }, [])

  const pushOfflineToasts = useCallback((devices) => {
    const prev = prevStatus.current
    const next = new Map(devices.map((d) => [d.id, d.status]))
    if (prev) {
      const fresh = []
      for (const d of devices) {
        const before = prev.get(d.id)
        if (before && before !== 'offline' && d.status === 'offline') {
          fresh.push({ id: `${d.id}-${Date.now()}`, name: d.name })
        }
      }
      if (fresh.length) {
        setToasts((list) => [...fresh, ...list].slice(0, 4))
        fresh.forEach((toast) => {
          setTimeout(() => dismissToast(toast.id), 6500)
        })
      }
    }
    prevStatus.current = next
  }, [dismissToast])

  const load = useCallback(async () => {
    try {
      const payload = await fetchDevices()
      setData(payload)
      hasData.current = true
      setError(false)
      setLive(true)
      pushOfflineToasts(payload.devices)
    } catch {
      setLive(false)
      if (!hasData.current) setError(true)
    } finally {
      setLoading(false)
    }
  }, [pushOfflineToasts])

  useEffect(() => {
    load()
    const timer = setInterval(load, POLL_MS)
    return () => clearInterval(timer)
  }, [load])

  const toggleTheme = () => setTheme((x) => (x === 'dark' ? 'light' : 'dark'))
  const toggleLang = () => setLang((x) => (x === 'en' ? 'ar' : 'en'))

  return (
    <div className="app">
      <Header
        t={t}
        lang={lang}
        theme={theme}
        live={live}
        onToggleTheme={toggleTheme}
        onToggleLang={toggleLang}
      />

      <AlertToasts toasts={toasts} t={t} onDismiss={dismissToast} />

      <main className="main" id="main">
        <div className="container">
          {loading && !data ? (
            <div className="state">
              <div className="spinner" />
              <p>{t.common.loading}</p>
            </div>
          ) : error && !data ? (
            <div className="state">
              <p>{t.common.error}</p>
              <button className="btn" onClick={load}>
                {t.common.retry}
              </button>
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<Dashboard data={data} t={t} lang={lang} />} />
              <Route path="/device/:id" element={<DeviceDetail t={t} lang={lang} />} />
              <Route path="*" element={<Dashboard data={data} t={t} lang={lang} />} />
            </Routes>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <span>{t.footer.note}</span>
          <span>
            {t.footer.by} <b>{BUILDER}</b> · NetraOps
          </span>
        </div>
      </footer>
    </div>
  )
}
