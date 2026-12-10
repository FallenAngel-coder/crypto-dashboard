import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from './Text'

const meta = {
  title: 'Atoms/Text',
  component: Text,
  args: { children: 'Оновлено щойно' },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Body: Story = {}
export const Muted: Story = { args: { variant: 'muted' } }
export const Title: Story = { args: { as: 'h1', variant: 'title', children: 'Огляд' } }
export const Heading: Story = { args: { as: 'h2', variant: 'heading', children: 'Показники' } }
export const Metric: Story = { args: { variant: 'metric', children: '1 024' } }
