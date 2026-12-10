import DashboardContainer from '../components/DashboardContainer'
import { Text } from '../ui/atoms/Text'

function DashboardPage() {
  return (
    <>
      <Text variant="muted">Ціни монет у USD та зміна за 24 години.</Text>
      <DashboardContainer />
    </>
  )
}

export default DashboardPage
