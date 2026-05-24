import type { LucideIcon } from 'lucide-react'

type StatCardProps = {
  label: string
  value: string | number
  accent: string
  icon: LucideIcon
}

export default function StatCard({ label, value, accent, icon: Icon }: StatCardProps) {
  return (
    <article className="stat-card">
      <span className="stat-accent" style={{ background: accent }} />
      <div className="stat-top">
        <p>{label}</p>
        <span className="stat-icon" style={{ color: accent }}>
          <Icon size={20} strokeWidth={2.4} />
        </span>
      </div>
      <strong>{value}</strong>
    </article>
  )
}
