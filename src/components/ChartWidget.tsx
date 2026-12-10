import { useDashboardStore } from '../store/useDashboardStore'
import type { Coin } from '../types'
import ChartTypeSwitch from './ChartTypeSwitch'
import { Text } from '../ui/atoms/Text'
import { Card } from '../ui/molecules/Card'
import { StatusMessage } from '../ui/molecules/StatusMessage'
import { SeriesChart } from '../ui/organisms/SeriesChart'

function ChartWidget({ coins }: { coins: Coin[] }) {
  const chartType = useDashboardStore((state) => state.chartType)
  const setChartType = useDashboardStore((state) => state.setChartType)
  const data = coins.slice(0, 10).map((coin) => ({
    label: coin.name,
    value: coin.current_price,
  }))

  return (
    <Card title="Порівняння цін монет">
      <Text variant="muted">До 10 монет поточної вибірки. Ціни в USD. Відсутні ціни не відображаються.</Text>
      <ChartTypeSwitch type={chartType} onChange={setChartType} />
      {data.some((coin) => coin.value != null)
        ? (
          <SeriesChart
            data={data}
            type={chartType}
            label={`${chartType === 'bar' ? 'Стовпчиковий' : 'Лінійний'} графік цін у USD`}
            seriesLabel="Ціна, USD"
            formatValue={(value) => value.toLocaleString('uk-UA', { style: 'currency', currency: 'USD' })}
          />
        )
        : <StatusMessage>Немає цін для побудови графіка.</StatusMessage>}
    </Card>
  )
}

export default ChartWidget
