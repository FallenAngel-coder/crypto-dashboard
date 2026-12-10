import { Outlet } from 'react-router'
import { Text } from '../ui/atoms/Text'
import Toggle from './Toggle'

function Layout() {
  return (
    <main className="dashboard">
      <Text as="h1" variant="title">Крипторинок</Text>
      <Toggle title="Тема застосунку" />
      <Outlet />
    </main>
  )
}

export default Layout
