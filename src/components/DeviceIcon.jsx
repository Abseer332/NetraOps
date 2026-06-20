import { Server, Router, Network, Monitor } from 'lucide-react'

const MAP = { server: Server, router: Router, switch: Network, client: Monitor }

export default function DeviceIcon({ type, size = 19 }) {
  const Icon = MAP[type] || Monitor
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />
}
