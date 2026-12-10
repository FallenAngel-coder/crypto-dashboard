import type { ChartType } from '../types'
import { Button } from '../ui/atoms/Button'

type ChartTypeSwitchProps = {
  type: ChartType
  onChange: (type: ChartType) => void
}

function ChartTypeSwitch({ type, onChange }: ChartTypeSwitchProps) {
  return (
    <div className="button-group" role="group" aria-label="Тип графіка">
      <Button aria-pressed={type === 'bar'} onClick={() => onChange('bar')}>
        Стовпчиковий
      </Button>
      <Button aria-pressed={type === 'line'} onClick={() => onChange('line')}>
        Лінійний
      </Button>
    </div>
  )
}

export default ChartTypeSwitch
