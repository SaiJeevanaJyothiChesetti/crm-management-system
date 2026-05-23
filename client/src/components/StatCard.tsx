type StatCardProps = {
  label: string
  value: string | number
  accent: string
}

export default function StatCard({ label, value, accent }: StatCardProps) {
  return (
    <article className="stat-card">
      <span className="stat-accent" style={{ background: accent }} />
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  )
}
