import { useDashboardStore } from '../store/useDashboardStore'
import { Button } from '../ui/atoms/Button'
import { Text } from '../ui/atoms/Text'
import { Card } from '../ui/molecules/Card'

type ToggleProps = {
  title: string
}

function Toggle({ title }: ToggleProps) {
  const theme = useDashboardStore((state) => state.theme)
  const toggleTheme = useDashboardStore((state) => state.toggleTheme)
  const isDark = theme === 'dark'

  return (
    <Card title={title}>
      <Text>Активний режим: {isDark ? 'темний' : 'світлий'}.</Text>
      <Button aria-pressed={isDark} onClick={toggleTheme}>
        Перемкнути оформлення
      </Button>
    </Card>
  )
}

export default Toggle
