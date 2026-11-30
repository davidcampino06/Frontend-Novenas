import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'

type StatCardProps = { icon: ReactNode; tone: 'green' | 'gold' | 'rose'; value: string; label: string; action: string; onClick: () => void }

export default function StatCard({ icon, tone, value, label, action, onClick }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>{icon}</div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-label">{label}</span>
      <button className="stat-action" onClick={onClick}>{action}<ChevronRight size={14} /></button>
    </div>
  )
}
