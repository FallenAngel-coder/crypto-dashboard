import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'
import { Select } from '../atoms/Select'
import { FormField } from '../molecules/FormField'
import { FilterBar } from './FilterBar'

const meta = {
  title: 'Organisms/FilterBar',
  component: FilterBar,
  args: {
    children: (
      <>
        <FormField label="Пошук">{(field) => <Input {...field} name="search" />}</FormField>
        <FormField label="Категорія">
          {(field) => <Select {...field} name="category"><option>Усі</option><option>Активні</option></Select>}
        </FormField>
      </>
    ),
    action: <Button type="reset">Скинути</Button>,
  },
} satisfies Meta<typeof FilterBar>

export default meta
type Story = StoryObj<typeof meta>

export const Wrap: Story = {}
export const Stack: Story = { args: { variant: 'stack' } }
