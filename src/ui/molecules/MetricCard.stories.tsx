import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '../atoms/Badge'
import { MetricCard } from './MetricCard'

const meta = {
  title: 'Molecules/MetricCard',
  component: MetricCard,
  args: {
    title: 'Перегляди',
    value: '1 024',
    caption: <>За добу: <Badge variant="success">+5,2%</Badge></>,
  },
} satisfies Meta<typeof MetricCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Raised: Story = { args: { variant: 'raised' } }
export const WithoutCaption: Story = { args: { caption: undefined } }
