import { useState } from 'react'
import { Button } from '../ui/atoms/Button'
import { Text } from '../ui/atoms/Text'
import { Card } from '../ui/molecules/Card'

type CounterProps = {
  title: string
  initialValue: number
  step: number
  min: number
  max: number
}

function Counter({ title, initialValue, step, min, max }: CounterProps) {
  const startingValue = Math.min(max, Math.max(min, initialValue))
  const [count, setCount] = useState(startingValue)

  return (
    <Card title={title}>
      <Text variant="metric" aria-live="polite">{count}</Text>
      <div className="button-group">
        <Button
          aria-label={`Зменшити на ${step}`}
          disabled={count <= min}
          onClick={() => setCount((value) => Math.max(min, value - step))}
        >−</Button>
        <Button
          aria-label={`Збільшити на ${step}`}
          disabled={count >= max}
          onClick={() => setCount((value) => Math.min(max, value + step))}
        >+</Button>
        <Button onClick={() => setCount(startingValue)}>Скинути</Button>
      </div>
    </Card>
  )
}

export default Counter
