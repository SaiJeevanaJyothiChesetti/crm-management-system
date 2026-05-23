export default function LoadingState({ label = 'Loading workspace' }: { label?: string }) {
  return (
    <div className="loading-state">
      <span />
      {label}
    </div>
  )
}
