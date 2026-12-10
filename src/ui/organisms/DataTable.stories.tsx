import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { DataTable } from './DataTable'

const meta = {
  title: 'Organisms/DataTable',
  component: DataTable,
  args: {
    label: 'Вибірка',
    columns: [{ id: 'name', label: 'Назва' }, { id: 'value', label: 'Кількість', align: 'end' }],
    rows: [
      { id: 'a', cells: { name: 'Альфа', value: 12 } },
      { id: 'b', cells: { name: 'Бета', value: 8 } },
    ],
  },
} satisfies Meta<typeof DataTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Compact: Story = { args: { density: 'compact' } }
export const Sortable: Story = {
  args: {
    columns: [
      { id: 'name', label: 'Назва', sort: 'ascending', onSort: fn() },
      { id: 'value', label: 'Кількість', align: 'end' },
    ],
  },
}
export const ActivatableRows: Story = { args: { onRowActivate: fn() } }
