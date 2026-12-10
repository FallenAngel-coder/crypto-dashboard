import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  args: { children: 'Без змін' },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = {}
export const Success: Story = { args: { variant: 'success', children: '+5,2%' } }
export const Danger: Story = { args: { variant: 'danger', children: '−2,1%' } }
