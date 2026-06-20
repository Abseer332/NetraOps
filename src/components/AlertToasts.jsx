import { AlertTriangle, X } from 'lucide-react'

export default function AlertToasts({ toasts, t, onDismiss }) {
  if (!toasts.length) return null
  return (
    <div className="toasts" role="region" aria-label={t.alert.offlineTitle}>
      {toasts.map((toast) => (
        <div className="toast" key={toast.id} role="alert">
          <AlertTriangle className="t-icon" size={18} strokeWidth={1.9} aria-hidden="true" />
          <div className="toast-body">
            <div className="toast-title">{t.alert.offlineTitle}</div>
            <div className="toast-text">{t.alert.offlineBody(toast.name)}</div>
          </div>
          <button className="toast-x" onClick={() => onDismiss(toast.id)} aria-label={t.alert.dismiss}>
            <X size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  )
}
