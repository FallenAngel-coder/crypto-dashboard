import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select'

const meta = {
  title: 'Atoms/Select',
  component: Select,
  args: {
    'aria-label': 'Порядок вибірки',
    defaultValue: 'name',
    children: [<option key="name" value="name">За назвою</option>, <option key="price" value="price">За ціною</option>],
  },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Compact: Story = { args: { density: 'compact' } }
export const Disabled: Story = { args: { disabled: true } }
