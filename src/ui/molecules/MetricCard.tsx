import type { ReactNode } from 'react'
import { Text } from '../atoms/Text'
import { Card } from './Card'

type MetricCardProps = {
  title: string
  value: ReactNode
  caption?: ReactNode
  variant?: 'flat' | 'raised'
}

export function MetricCard({ title, value, caption, variant = 'flat' }: MetricCardProps) {
  return (
    <Card title={title} variant={variant}>
      <Text variant="metric">{value}</Text>
      {caption != null && <Text>{caption}</Text>}
    </Card>
  )
}
