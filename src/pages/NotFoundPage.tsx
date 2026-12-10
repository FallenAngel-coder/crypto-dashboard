import { TextLink } from '../ui/atoms/TextLink'
import { Card } from '../ui/molecules/Card'

function NotFoundPage() {
  return (
    <Card title="404 — сторінку не знайдено">
      <TextLink to="/">На головну</TextLink>
    </Card>
  )
}

export default NotFoundPage
