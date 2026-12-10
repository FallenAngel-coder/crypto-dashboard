import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Text } from '../atoms/Text'

type SeriesChartProps = {
  data: { label: string; value: number | null }[]
  type: 'line' | 'bar'
  label: string
  seriesLabel: string
  formatValue?: (value: number) => string
}

export function SeriesChart({ data, type, label, seriesLabel, formatValue }: SeriesChartProps) {
  const axes = (
    <>
      <CartesianGrid stroke="var(--color-border)" strokeDasharray="var(--chart-grid-dash)" />
      <XAxis dataKey="label" stroke="var(--color-muted)" />
      <YAxis
        stroke="var(--color-muted)"
        tickFormatter={(value: number) => value.toLocaleString('uk-UA', { notation: 'compact' })}
      />
      <Tooltip
        cursor={{ fill: 'var(--color-hover)', stroke: 'var(--color-border)' }}
        content={({ active, label, payload }) => {
          const value = payload[0]?.value
          if (!active || typeof value !== 'number') return null

          return (
            <div className="ui-chart-tooltip" role="status">
              <Text>{label}</Text>
              <Text>{seriesLabel}: {formatValue?.(value) ?? value.toLocaleString('uk-UA')}</Text>
            </div>
          )
        }}
      />
    </>
  )

  return (
    <div className="ui-series-chart" role="group" aria-label={label}>
      <ResponsiveContainer>
        {type === 'bar' ? (
          <BarChart data={data}>
            {axes}
            <Bar dataKey="value" name={seriesLabel} fill="var(--color-primary)" isAnimationActive={false} />
          </BarChart>
        ) : (
          <LineChart data={data}>
            {axes}
            <Line dataKey="value" name={seriesLabel} stroke="var(--color-primary)" strokeWidth="var(--chart-stroke)" isAnimationActive={false} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
