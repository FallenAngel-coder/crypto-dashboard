import { Badge } from '../ui/atoms/Badge'
import { MetricCard } from '../ui/molecules/MetricCard'

type KpiCardProps = {
  title: string
  value: string
  change: number | null
}

function KpiCard({ title, value, change }: KpiCardProps) {
  const variant = change === null || change === 0 ? 'neutral' : change > 0 ? 'success' : 'danger'
  const changeText = change === null
    ? '—'
    : `${change > 0 ? '+' : change < 0 ? '−' : ''}${Math.abs(change).toFixed(2)}%`

  return (
    <MetricCard
      title={title}
      value={value}
      caption={<>За 24 години: <Badge variant={variant}>{changeText}</Badge></>}
    />
  )
}

export default KpiCard
